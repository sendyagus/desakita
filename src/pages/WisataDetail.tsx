import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import BookingReceipt from '../components/BookingReceipt'
import LoginRequiredModal from '../components/LoginRequiredModal'
import { useAuth } from '../contexts/AuthContext'
import {
  api,
  ApiError,
  type Booking,
  type Destination,
  type DestinationReview,
  type NearbyLodging,
} from '../lib/api'
import { resolveMediaUrl } from '../lib/media'
import { calcBookingTotal, calcNights, formatRupiah, parseRupiah } from '../lib/booking'

interface Accommodation {
  id: number
  name: string
  type: string
  price: string
  pricePerDayPerPerson: number
  rating: number
  image: string
  distance: string
  facilities: string[]
}

function mapsEmbedSrc(url?: string | null): string | null {
  if (!url) return null
  if (url.includes('/maps/embed') || url.includes('google.com/maps/embed')) return url
  return null
}

function mapsOpenUrl(url: string | null | undefined, location: string): string {
  if (url?.trim()) return url.trim()
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`
}

export default function WisataDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { user } = useAuth()
  const [selectedImage, setSelectedImage] = useState(0)
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [selectedAccommodation, setSelectedAccommodation] = useState<Accommodation | null>(null)
  const [raw, setRaw] = useState<Destination | null>(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [reviews, setReviews] = useState<DestinationReview[]>([])
  const [nearbyItems, setNearbyItems] = useState<NearbyLodging[]>([])
  const [nearbyType, setNearbyType] = useState<'lodgings' | 'attractions'>('lodgings')
  const [bookingForm, setBookingForm] = useState({
    guest_name: '',
    phone: '',
    check_in: '',
    check_out: '',
    guests_count: 2,
  })
  const [bookingSubmitting, setBookingSubmitting] = useState(false)
  const [bookingError, setBookingError] = useState<string | null>(null)
  const [bookingStep, setBookingStep] = useState<'form' | 'payment'>('form')
  const [completedBooking, setCompletedBooking] = useState<Booking | null>(null)
  const openBookingState = location.state as
    | { openBooking?: boolean; accommodation_id?: number }
    | null
  const [shouldOpenBooking, setShouldOpenBooking] = useState(
    () => Boolean(openBookingState?.openBooking)
  )
  const [pendingAccommodationId, setPendingAccommodationId] = useState<
    number | null
  >(() => openBookingState?.accommodation_id ?? null)
  const [showLoginModal, setShowLoginModal] = useState(false)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    setLoadError(null)
    Promise.all([
      api.getDestination(id),
      api.getDestinationReviews(id),
      api.getNearbyLodgings(id, 10),
    ])
      .then(([destRes, revRes, nearRes]) => {
        setRaw(destRes.data)
        setReviews(revRes.data)
        setNearbyItems(nearRes.data)
        setNearbyType(nearRes.type)
        setLoadError(null)
      })
      .catch((err) => {
        setLoadError(err instanceof Error ? err.message : 'Destinasi tidak ditemukan')
        setRaw(null)
        setReviews([])
      })
      .finally(() => setLoading(false))
  }, [id])

  useEffect(() => {
    if (!shouldOpenBooking || loading || !raw) return
    setShouldOpenBooking(false)
    navigate(location.pathname, { replace: true, state: {} })

    if (!user) {
      setShowLoginModal(true)
      return
    }

    const openForAccommodation = (acc: Accommodation) => {
      setBookingForm({
        guest_name: user.name,
        phone: '',
        check_in: '',
        check_out: '',
        guests_count: 2,
      })
      setBookingError(null)
      setBookingStep('form')
      setSelectedAccommodation(acc)
      setShowBookingModal(true)
    }

    if (raw.category === 'penginapan') {
      openForAccommodation({
        id: raw.id,
        name: raw.name,
        type: raw.lodging_type || 'Penginapan',
        price: raw.price,
        pricePerDayPerPerson: raw.price_value || parseRupiah(raw.price),
        rating: raw.rating,
        image: resolveMediaUrl(raw.image),
        distance: raw.location,
        facilities: raw.facilities,
      })
    } else if (nearbyItems.length > 0) {
      const chosen =
        pendingAccommodationId != null
          ? nearbyItems.find((x) => x.id === pendingAccommodationId) ??
            nearbyItems[0]
          : nearbyItems[0]
      openForAccommodation({
        id: chosen.id,
        name: chosen.name,
        type: chosen.type,
        price: chosen.price,
        pricePerDayPerPerson: chosen.price_per_day_per_person,
        rating: chosen.rating,
        image: resolveMediaUrl(chosen.image),
        distance: chosen.distance_label,
        facilities: chosen.facilities,
      })
    }
  }, [
    shouldOpenBooking,
    loading,
    raw,
    nearbyItems,
    user,
    pendingAccommodationId,
    id,
    navigate,
    location.pathname,
  ])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-gray-500">
          Memuat detail wisata...
        </div>
      </div>
    )
  }

  if (loadError || !raw) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <p className="text-red-600 mb-4">{loadError || 'Data tidak tersedia'}</p>
          <Link to="/wisata" className="text-[#2d5f3f] hover:underline">
            ← Kembali ke daftar wisata
          </Link>
        </div>
      </div>
    )
  }

  const images =
    raw.gallery && raw.gallery.length > 0
      ? raw.gallery
      : [raw.image]

  const destination = {
    id: raw.id,
    name: raw.name,
    description: raw.description,
    fullDescription:
      raw.full_description ||
      raw.description,
    images,
    location: raw.location,
    category: raw.category,
    rating: raw.rating,
    reviews: raw.reviews,
    price: raw.price,
    openHours: raw.open_hours,
    facilities: raw.facilities.map((name) => ({
      icon: '✓',
      name,
    })),
    mapsUrl: raw.maps_url,
    mapsEmbed: mapsEmbedSrc(raw.maps_url),
    tips: [
      'Datang saat sore hari untuk menikmati sunset terbaik',
      'Bawa jaket karena udara cukup sejuk di malam hari',
      'Cek cuaca sebelum berkunjung',
    ],
    activities: [
      'Menikmati pemandangan alam',
      'Berfoto di spot instagramable',
      'Bersantai bersama keluarga',
    ],
  }

  const defaultStayPrice = raw.price_value || parseRupiah(raw.price)
  const isPenginapan = raw.category === 'penginapan'

  const toAccommodation = (item: NearbyLodging): Accommodation => ({
    id: item.id,
    name: item.name,
    type: item.type,
    price: item.price,
    pricePerDayPerPerson: item.price_per_day_per_person,
    rating: item.rating,
    image: resolveMediaUrl(item.image),
    distance: item.distance_label,
    facilities: item.facilities,
  })

  const accommodations: Accommodation[] = nearbyItems.map(toAccommodation)

  const handleBooking = (accommodation: Accommodation) => {
    if (!user) {
      setPendingAccommodationId(accommodation.id)
      setShowLoginModal(true)
      return
    }
    setBookingForm({
      guest_name: user.name,
      phone: '',
      check_in: '',
      check_out: '',
      guests_count: 2,
    })
    setBookingError(null)
    setBookingStep('form')
    setSelectedAccommodation(accommodation)
    setShowBookingModal(true)
  }

  const handleBookSelfLodging = () => {
    handleBooking({
      id: raw.id,
      name: raw.name,
      type: raw.lodging_type || 'Penginapan',
      price: raw.price,
      pricePerDayPerPerson: defaultStayPrice,
      rating: raw.rating,
      image: resolveMediaUrl(raw.image),
      distance: raw.location,
      facilities: raw.facilities,
    })
  }

  const bookingNights = calcNights(bookingForm.check_in, bookingForm.check_out)
  const pricePerDay = selectedAccommodation?.pricePerDayPerPerson ?? defaultStayPrice
  const bookingTotal = calcBookingTotal(pricePerDay, bookingNights, bookingForm.guests_count)

  const goToPayment = (e: React.FormEvent) => {
    e.preventDefault()
    if (bookingNights <= 0) {
      setBookingError('Tanggal check-out harus setelah check-in')
      return
    }
    if (bookingTotal <= 0) {
      setBookingError('Periksa tanggal dan jumlah tamu')
      return
    }
    setBookingError(null)
    setBookingStep('payment')
  }

  const submitPayment = async () => {
    if (!selectedAccommodation || !raw) return
    setBookingSubmitting(true)
    setBookingError(null)
    try {
      const { data } = await api.createBooking({
        destination_id: raw.id,
        accommodation_name: selectedAccommodation.name,
        accommodation_type: selectedAccommodation.type,
        price_per_day_per_person: pricePerDay,
        guest_name: bookingForm.guest_name,
        phone: bookingForm.phone,
        check_in: bookingForm.check_in,
        check_out: bookingForm.check_out,
        guests_count: bookingForm.guests_count,
        confirm_payment: true,
      })
      setShowBookingModal(false)
      setCompletedBooking(data)
    } catch (err) {
      setBookingError(
        err instanceof ApiError ? err.message : 'Gagal memproses pembayaran'
      )
    } finally {
      setBookingSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">{destination.name}</h1>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
              <span className="ml-1 font-semibold text-gray-900">{destination.rating}</span>
              <span className="ml-1 text-gray-600">({destination.reviews} review)</span>
            </div>
            <span className="text-gray-300">•</span>
            <span className="text-gray-600">📍 {destination.location}</span>
            <span className="text-gray-300">•</span>
            <span className="text-gray-600">🏷️ {destination.category}</span>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="col-span-4 md:col-span-3 row-span-2">
            <img
              src={destination.images[selectedImage]}
              alt={destination.name}
              className="w-full h-[500px] object-cover rounded-lg"
            />
          </div>
          {destination.images.slice(1, 4).map((image, index) => (
            <div key={index} className="col-span-2 md:col-span-1">
              <img
                src={image}
                alt={`${destination.name} ${index + 2}`}
                onClick={() => setSelectedImage(index + 1)}
                className="w-full h-[160px] object-cover rounded-lg cursor-pointer hover:opacity-80 transition"
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Tentang Destinasi</h2>
              <p className="text-gray-700 leading-relaxed mb-4">{destination.description}</p>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">{destination.fullDescription}</p>
            </div>

            {/* Facilities */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Fasilitas</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {destination.facilities.map((facility, index) => (
                  <div key={index} className="flex items-center space-x-2 text-gray-700">
                    <span className="text-2xl">{facility.icon}</span>
                    <span className="text-sm">{facility.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Activities */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Aktivitas</h2>
              <ul className="space-y-2">
                {destination.activities.map((activity, index) => (
                  <li key={index} className="flex items-start space-x-2 text-gray-700">
                    <span className="text-[#2d5f3f] mt-1">✓</span>
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tips */}
            <div className="bg-gradient-to-r from-[#2d5f3f] to-[#1a3a28] rounded-lg shadow-md p-6 text-white">
              <h2 className="text-2xl font-bold mb-4">💡 Tips Berkunjung</h2>
              <ul className="space-y-2">
                {destination.tips.map((tip, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="mt-1">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Map */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">📍 Lokasi</h2>
              <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                {destination.mapsEmbed ? (
                  <iframe
                    src={destination.mapsEmbed}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    title="Location Map"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-gray-500 p-6 text-center">
                    <p className="mb-2">Peta belum tersedia untuk destinasi ini.</p>
                    <a
                      href={mapsOpenUrl(destination.mapsUrl, destination.location)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#2d5f3f] font-medium hover:underline"
                    >
                      Buka lokasi di Google Maps
                    </a>
                  </div>
                )}
              </div>
              <div className="mt-4 flex items-center justify-between">
                <p className="text-gray-600">{destination.location}</p>
                <a
                  href={mapsOpenUrl(destination.mapsUrl, destination.location)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2d5f3f] hover:text-[#234a32] font-medium flex items-center space-x-1"
                >
                  <span>Buka di Google Maps</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                ⭐ Review Pengunjung ({destination.reviews})
              </h2>
              {reviews.length === 0 ? (
                <p className="text-gray-500 text-sm">
                  Belum ada ulasan. Ulasan muncul setelah pengunjung menyelesaikan booking yang
                  diverifikasi.
                </p>
              ) : (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-200 pb-4 last:border-0">
                      <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 bg-[#2d5f3f]/10 text-[#2d5f3f] rounded-full flex items-center justify-center text-sm font-bold">
                          {(review.user?.name ?? 'U').charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-semibold text-gray-900">
                              {review.user?.name ?? 'Pengunjung'}
                            </h4>
                            <span className="text-sm text-gray-500">
                              {new Date(review.created_at).toLocaleDateString('id-ID', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric',
                              })}
                            </span>
                          </div>
                          <div className="flex items-center mb-2">
                            {[...Array(5)].map((_, i) => (
                              <svg
                                key={i}
                                className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'} fill-current`}
                                viewBox="0 0 20 20"
                              >
                                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                              </svg>
                            ))}
                          </div>
                          <p className="text-gray-700">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Booking Card */}
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4 mb-6">
              <div className="mb-4">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-3xl font-bold text-[#2d5f3f]">{destination.price}</span>
                  <span className="text-gray-600 text-sm">/hari/orang</span>
                </div>
                <p className="text-sm text-gray-600">
                  {raw.category === 'penginapan' ? 'Harga menginap' : 'Estimasi harga menginap'}
                </p>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">🕐 Jam Buka</span>
                  <span className="font-medium text-gray-900">{destination.openHours}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">📅 Buka Setiap Hari</span>
                  <span className="font-medium text-green-600">✓</span>
                </div>
              </div>

              {isPenginapan ? (
                <button
                  type="button"
                  onClick={handleBookSelfLodging}
                  className="w-full bg-[#2d5f3f] text-white py-3 rounded-lg hover:bg-[#234a32] transition font-semibold mb-3"
                >
                  Booking Penginapan
                </button>
              ) : (
                <button className="w-full bg-[#2d5f3f] text-white py-3 rounded-lg hover:bg-[#234a32] transition font-semibold mb-3 opacity-60 cursor-not-allowed">
                  Tiket Wisata (lihat penginapan di bawah)
                </button>
              )}
              
              <button className="w-full border-2 border-[#2d5f3f] text-[#2d5f3f] py-3 rounded-lg hover:bg-[#2d5f3f] hover:text-white transition font-semibold">
                Hubungi Kami
              </button>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-1">
                {nearbyType === 'attractions'
                  ? '🗺️ Wisata Terdekat'
                  : '🏨 Rekomendasi Penginapan Terdekat'}
              </h3>
              <p className="text-xs text-gray-500 mb-4">
                {nearbyType === 'attractions'
                  ? 'Destinasi wisata dalam radius maks. 10 km'
                  : 'Penginapan tersedia dalam radius maks. 10 km dari destinasi ini'}
              </p>
              {accommodations.length === 0 ? (
                <p className="text-gray-500 text-sm">
                  {isPenginapan
                    ? 'Belum ada wisata terdekat terdaftar dalam 10 km.'
                    : 'Belum ada penginapan terdekat dalam 10 km. Filter kategori Penginapan di halaman Wisata.'}
                </p>
              ) : (
              <div className="space-y-4">
                {accommodations.map((accommodation) => (
                  <div key={accommodation.id} className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition">
                    <img
                      src={accommodation.image}
                      alt={accommodation.name}
                      className="w-full h-32 object-cover rounded-lg mb-3"
                    />
                    <h4 className="font-semibold text-gray-900 mb-1">{accommodation.name}</h4>
                    <div className="flex items-center mb-2">
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{accommodation.type}</span>
                      <div className="flex items-center ml-2">
                        <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                        <span className="text-xs ml-1 text-gray-600">{accommodation.rating}</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 mb-2">📍 {accommodation.distance}</p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {accommodation.facilities.map((facility, index) => (
                        <span key={index} className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded">
                          {facility}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-bold text-[#2d5f3f]">{accommodation.price}</span>
                        <span className="text-xs text-gray-500 block">/hari/orang</span>
                      </div>
                      {nearbyType === 'lodgings' ? (
                        <button
                          type="button"
                          onClick={() => handleBooking(accommodation)}
                          className="bg-[#2d5f3f] text-white px-4 py-2 rounded-lg text-sm hover:bg-[#234a32] transition"
                        >
                          Booking
                        </button>
                      ) : (
                        <Link
                          to={`/wisata/${accommodation.id}`}
                          className="bg-[#2d5f3f] text-white px-4 py-2 rounded-lg text-sm hover:bg-[#234a32] transition"
                        >
                          Lihat
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && selectedAccommodation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Booking Penginapan</h3>
              <button
                onClick={() => setShowBookingModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <img
              src={selectedAccommodation.image}
              alt={selectedAccommodation.name}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />

            <h4 className="font-semibold text-gray-900 mb-2">{selectedAccommodation.name}</h4>
            <p className="text-sm text-gray-600 mb-4">{selectedAccommodation.distance}</p>

            {bookingError && (
              <p className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm">{bookingError}</p>
            )}

            {bookingStep === 'payment' ? (
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Harga / hari / orang</span>
                    <span>{formatRupiah(pricePerDay)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Durasi</span>
                    <span>{bookingNights} malam</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Jumlah orang</span>
                    <span>{bookingForm.guests_count} orang</span>
                  </div>
                  <div className="flex justify-between font-bold text-[#2d5f3f] pt-2 border-t">
                    <span>Total pembayaran</span>
                    <span>{formatRupiah(bookingTotal)}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500">
                  Simulasi pembayaran. Setelah bayar, struk akan diterbitkan dan booking masuk
                  riwayat (menunggu verifikasi admin).
                </p>
                <button
                  type="button"
                  onClick={() => setBookingStep('form')}
                  className="w-full py-2 border rounded-lg text-sm"
                >
                  ← Ubah data
                </button>
                <button
                  type="button"
                  onClick={submitPayment}
                  disabled={bookingSubmitting}
                  className="w-full bg-[#2d5f3f] text-white py-3 rounded-lg font-semibold disabled:opacity-50"
                >
                  {bookingSubmitting ? 'Memproses...' : 'Bayar Sekarang'}
                </button>
              </div>
            ) : (
            <form onSubmit={goToPayment} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  value={bookingForm.guest_name}
                  onChange={(e) =>
                    setBookingForm({ ...bookingForm, guest_name: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d5f3f]"
                  placeholder="Masukkan nama lengkap"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">No. Telepon</label>
                <input
                  type="tel"
                  required
                  value={bookingForm.phone}
                  onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d5f3f]"
                  placeholder="08xxxxxxxxxx"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Check-in</label>
                  <input
                    type="date"
                    required
                    value={bookingForm.check_in}
                    onChange={(e) =>
                      setBookingForm({ ...bookingForm, check_in: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d5f3f]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Check-out</label>
                  <input
                    type="date"
                    required
                    value={bookingForm.check_out}
                    onChange={(e) =>
                      setBookingForm({ ...bookingForm, check_out: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d5f3f]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Jumlah Tamu</label>
                <select
                  required
                  value={bookingForm.guests_count}
                  onChange={(e) =>
                    setBookingForm({ ...bookingForm, guests_count: +e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d5f3f]"
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n} Orang{n >= 5 ? '+' : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div className="border-t pt-4 space-y-2">
                <p className="text-xs text-gray-500">
                  {formatRupiah(pricePerDay)} × {bookingNights || '—'} malam × {bookingForm.guests_count}{' '}
                  orang
                </p>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">Total estimasi</span>
                  <span className="text-2xl font-bold text-[#2d5f3f]">
                    {bookingTotal > 0 ? formatRupiah(bookingTotal) : '—'}
                  </span>
                </div>
                <button
                  type="submit"
                  disabled={bookingNights <= 0}
                  className="w-full bg-[#2d5f3f] text-white py-3 rounded-lg hover:bg-[#234a32] transition font-semibold disabled:opacity-50"
                >
                  Lanjut ke Pembayaran
                </button>
              </div>
            </form>
            )}
          </div>
        </div>
      )}

      {completedBooking && (
        <BookingReceipt
          booking={completedBooking}
          onClose={() => {
            setCompletedBooking(null)
            navigate('/dashboard')
          }}
        />
      )}

      <LoginRequiredModal
        open={showLoginModal}
        title="Login diperlukan"
        message="Silakan login dulu untuk melakukan booking."
        confirmLabel="Login"
        cancelLabel="Batal"
        onClose={() => setShowLoginModal(false)}
        onConfirm={() => {
          setShowLoginModal(false)
          navigate('/login', {
            state: {
              from: `/wisata/${id}`,
              openBooking: true,
              accommodation_id: pendingAccommodationId ?? undefined,
            },
          })
        }}
      />
    </div>
  )
}
