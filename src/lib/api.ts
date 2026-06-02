const API_BASE = import.meta.env.VITE_API_URL || '/api'

const TOKEN_KEY = 'desakita_token'

export interface ApiUser {
  id: number
  name: string
  email: string
  is_admin: boolean
}

export interface Destination {
  id: number
  name: string
  description: string
  full_description?: string | null
  image: string
  location: string
  maps_url?: string | null
  category: string
  lodging_type?: string | null
  rating: number
  reviews: number
  price: string
  price_value?: number
  distance_km?: number
  facilities_score?: number
  facilities: string[]
  open_hours: string
  gallery?: string[] | null
}

export interface ChatTurn {
  role: 'user' | 'model'
  text: string
}

export interface SpkWeights {
  harga: number
  rating: number
  fasilitas: number
  jarak: number
  popularitas: number
}

export interface SpkRankingItem {
  rank: number
  id: number
  name: string
  location: string
  image: string
  rating: number
  price: string
  distance_km: number
  facilities: string[]
  facilities_score: number
  reviews: number
  category: string
  saw_score: number
  wp_score: number
  saw_rank: number
  wp_rank: number
}

export interface NearbyLodging {
  id: number
  name: string
  type: string
  image: string
  price: string
  price_per_day_per_person: number
  rating: number
  distance_km: number
  distance_label: string
  facilities: string[]
  location: string
  is_attraction?: boolean
}

export interface DestinationReview {
  id: number
  user_id: number
  destination_id: number
  booking_id: number
  rating: number
  comment: string
  created_at: string
  updated_at: string
  user?: Pick<ApiUser, 'id' | 'name' | 'email'>
}

export type BookingStatus = 'pending' | 'approved' | 'rejected'
export type PaymentStatus = 'unpaid' | 'paid'

export interface Booking {
  id: number
  user_id: number
  destination_id: number
  accommodation_name: string
  accommodation_type?: string | null
  price_display?: string | null
  guest_name: string
  phone: string
  check_in: string
  check_out: string
  guests_count: number
  nights?: number
  price_per_day_per_person?: number
  total_amount?: number
  payment_status?: PaymentStatus
  receipt_code?: string | null
  status: BookingStatus
  admin_note?: string | null
  created_at: string
  updated_at: string
  destination?: Pick<Destination, 'id' | 'name' | 'image' | 'location'>
  user?: Pick<ApiUser, 'id' | 'name' | 'email'>
}

export interface ReportChartPoint {
  label: string
  total: number
  approved: number
  pending: number
  rejected: number
}

export interface AdminReport {
  period: 'daily' | 'monthly' | 'quarterly'
  range: { start: string; end: string }
  summary: { total: number; approved: number; pending: number; rejected: number }
  chart: ReportChartPoint[]
  bookings: Booking[]
}

export interface SpkResult {
  empty: boolean
  rankings: SpkRankingItem[]
  calculation: {
    criteria: { key: string; label: string; type: string }[]
    user_weights: SpkWeights
    normalized_weights: Record<string, number>
    decision_matrix: { id: number; name: string; values: Record<string, number> }[]
    normalized_matrix_saw: Record<string, number>[]
    saw_scores: { id: number; name: string; score: number }[]
    wp_scores: { id: number; name: string; score: number }[]
    saw_ranking: { rank: number; id: number; name: string; score: number }[]
    wp_ranking: { rank: number; id: number; name: string; score: number }[]
  }
}

class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public errors?: Record<string, string[]>
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token: string | null) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token)
  } else {
    localStorage.removeItem(TOKEN_KEY)
  }
}

function extractErrorMessage(data: Record<string, unknown>, status: number): string {
  if (data.message && typeof data.message === 'string') return data.message
  if (data.errors && typeof data.errors === 'object') {
    const flat = Object.values(data.errors as Record<string, string[]>).flat()
    if (flat[0]) return flat[0]
  }
  return `Request gagal (${status})`
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  auth = false
): Promise<T> {
  const headers: Record<string, string> = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  }

  if (auth) {
    const token = getToken()
    if (token) headers.Authorization = `Bearer ${token}`
  }

  let response: Response
  try {
    response = await fetch(`${API_BASE}${path}`, { ...options, headers })
  } catch {
    throw new ApiError(
      'Tidak dapat terhubung ke server. Pastikan backend Laravel berjalan (php artisan serve).',
      0
    )
  }

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new ApiError(
      extractErrorMessage(data as Record<string, unknown>, response.status),
      response.status,
      data.errors
    )
  }

  return data as T
}

export const api = {
  register: (name: string, email: string, password: string) =>
    request<{ user: ApiUser; token: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    }),

  login: (email: string, password: string) =>
    request<{ user: ApiUser; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  logout: () =>
    request<{ message: string }>('/auth/logout', { method: 'POST' }, true),

  me: () => request<{ user: ApiUser }>('/auth/me', {}, true),

  getDestinations: (params?: Record<string, string>) => {
    const query = params ? '?' + new URLSearchParams(params).toString() : ''
    return request<{ data: Destination[] }>(`/destinations${query}`)
  },

  getDestination: (id: number | string) =>
    request<{ data: Destination }>(`/destinations/${id}`),

  getDestinationReviews: (destinationId: number | string) =>
    request<{ data: DestinationReview[] }>(`/destinations/${destinationId}/reviews`),

  getNearbyLodgings: (destinationId: number | string, maxKm = 10) =>
    request<{ data: NearbyLodging[]; type: 'lodgings' | 'attractions' }>(
      `/destinations/${destinationId}/nearby-lodgings?max_km=${maxKm}`
    ),

  getBooking: (id: number) => request<{ data: Booking }>(`/bookings/${id}`, {}, true),

  getReviewableBookings: () =>
    request<{ data: Booking[] }>('/reviews/reviewable', {}, true),

  createReview: (payload: { booking_id: number; rating: number; comment: string }) =>
    request<{ data: DestinationReview }>(
      '/reviews',
      { method: 'POST', body: JSON.stringify(payload) },
      true
    ),

  chat: (message: string, history: ChatTurn[]) =>
    request<{ reply: string; recommendations?: { id: number; name: string }[] }>(
      '/chat',
      { method: 'POST', body: JSON.stringify({ message, history }) },
      !!getToken()
    ),

  spkRecommend: (weights: SpkWeights, category?: string, search?: string) =>
    request<SpkResult>('/spk/recommend', {
      method: 'POST',
      body: JSON.stringify({ weights, category, search }),
    }),

  adminUploadImage: async (file: File) => {
    const token = getToken()
    const formData = new FormData()
    formData.append('image', file)

    const response = await fetch(`${API_BASE}/admin/upload-image`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: formData,
    })

    const data = await response.json().catch(() => ({}))
    if (!response.ok) {
      throw new ApiError(
        extractErrorMessage(data as Record<string, unknown>, response.status),
        response.status
      )
    }
    return data as { url: string; path: string }
  },

  adminListDestinations: () =>
    request<{ data: Destination[] }>('/admin/destinations', {}, true),

  adminCreateDestination: (payload: Partial<Destination>) =>
    request<{ data: Destination }>(
      '/admin/destinations',
      { method: 'POST', body: JSON.stringify(payload) },
      true
    ),

  adminUpdateDestination: (id: number, payload: Partial<Destination>) =>
    request<{ data: Destination }>(
      `/admin/destinations/${id}`,
      { method: 'PUT', body: JSON.stringify(payload) },
      true
    ),

  adminDeleteDestination: (id: number) =>
    request<{ message: string }>(
      `/admin/destinations/${id}`,
      { method: 'DELETE' },
      true
    ),

  adminGetDestinationReviews: (destinationId: number) =>
    request<{
      data: DestinationReview[]
      stats: { rating: number; reviews: number }
    }>(`/admin/destinations/${destinationId}/reviews`, {}, true),

  getMyBookings: () => request<{ data: Booking[] }>('/bookings', {}, true),

  createBooking: (payload: {
    destination_id: number
    accommodation_name: string
    accommodation_type?: string
    price_per_day_per_person: number
    guest_name: string
    phone: string
    check_in: string
    check_out: string
    guests_count: number
    confirm_payment: boolean
  }) =>
    request<{ data: Booking }>(
      '/bookings',
      { method: 'POST', body: JSON.stringify(payload) },
      true
    ),

  adminListBookings: (status?: BookingStatus) => {
    const query = status ? `?status=${status}` : ''
    return request<{ data: Booking[] }>(`/admin/bookings${query}`, {}, true)
  },

  adminUpdateBooking: (
    id: number,
    payload: { status: BookingStatus; admin_note?: string }
  ) =>
    request<{ data: Booking }>(
      `/admin/bookings/${id}`,
      { method: 'PUT', body: JSON.stringify(payload) },
      true
    ),

  adminListUsers: () => request<{ data: ApiUser[] }>('/admin/users', {}, true),

  adminCreateUser: (payload: {
    name: string
    email: string
    password: string
    is_admin?: boolean
  }) =>
    request<{ data: ApiUser }>(
      '/admin/users',
      { method: 'POST', body: JSON.stringify(payload) },
      true
    ),

  adminUpdateUser: (
    id: number,
    payload: Partial<{
      name: string
      email: string
      password: string
      is_admin: boolean
    }>
  ) =>
    request<{ data: ApiUser }>(
      `/admin/users/${id}`,
      { method: 'PUT', body: JSON.stringify(payload) },
      true
    ),

  adminDeleteUser: (id: number) =>
    request<{ message: string }>(`/admin/users/${id}`, { method: 'DELETE' }, true),

  adminGetReport: (period: 'daily' | 'monthly' | 'quarterly') =>
    request<AdminReport>(`/admin/reports?period=${period}`, {}, true),
}

export { ApiError }
