import { useEffect, useState } from 'react'
import { api, ApiError, type Destination, type DestinationReview } from '../lib/api'
import { resolveMediaUrl } from '../lib/media'

interface AdminDestinationsPanelProps {
  onBack?: () => void
}

const emptyForm = (): Partial<Destination> => ({
  name: '',
  description: '',
  image: '',
  location: '',
  category: 'pantai',
  price: 'Rp 0',
  price_value: 0,
  distance_km: 0,
  facilities_score: 3,
  facilities: [],
  open_hours: '08:00 - 17:00',
  maps_url: '',
})

function Field({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-800 dark:text-gray-200 mb-1">
        {label}
      </label>
      {hint && (
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1.5">{hint}</p>
      )}
      {children}
    </div>
  )
}

const inputClass =
  'w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-[#2d5f3f] focus:border-transparent'

export default function AdminDestinationsPanel({ onBack }: AdminDestinationsPanelProps) {
  const [list, setList] = useState<Destination[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState<Partial<Destination>>(emptyForm())
  const [editingId, setEditingId] = useState<number | null>(null)
  const [facilitiesText, setFacilitiesText] = useState('')
  const [saving, setSaving] = useState(false)
  const [imageMode, setImageMode] = useState<'url' | 'upload'>('url')
  const [uploading, setUploading] = useState(false)
  const [destinationReviews, setDestinationReviews] = useState<DestinationReview[]>([])
  const [reviewStats, setReviewStats] = useState({ rating: 0, reviews: 0 })
  const [reviewsLoading, setReviewsLoading] = useState(false)

  const load = () => {
    setLoading(true)
    api
      .adminListDestinations()
      .then(({ data }) => setList(data))
      .catch((err) =>
        setError(err instanceof ApiError ? err.message : 'Gagal memuat data')
      )
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  useEffect(() => {
    if (!editingId) {
      setDestinationReviews([])
      setReviewStats({ rating: 0, reviews: 0 })
      return
    }
    setReviewsLoading(true)
    api
      .adminGetDestinationReviews(editingId)
      .then(({ data, stats }) => {
        setDestinationReviews(data)
        setReviewStats(stats)
        setForm((f) => ({ ...f, rating: stats.rating, reviews: stats.reviews }))
      })
      .catch(() => {
        setDestinationReviews([])
      })
      .finally(() => setReviewsLoading(false))
  }, [editingId])

  const openCreate = () => {
    setEditingId(null)
    setForm(emptyForm())
    setFacilitiesText('')
    setImageMode('url')
    setDestinationReviews([])
    setReviewStats({ rating: 0, reviews: 0 })
  }

  const openEdit = (d: Destination) => {
    setEditingId(d.id)
    setForm({ ...d })
    setFacilitiesText(d.facilities.join(', '))
    setImageMode(d.image.includes('/storage/') ? 'upload' : 'url')
  }

  const handleImageFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('File harus berupa gambar (JPG, PNG, WebP, dll.)')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Ukuran gambar maksimal 5 MB')
      return
    }
    setUploading(true)
    setError(null)
    try {
      const { url } = await api.adminUploadImage(file)
      setForm((f) => ({ ...f, image: url }))
      setImageMode('upload')
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Gagal mengunggah gambar')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const syncPriceValue = (priceText: string) => {
    const num = parseInt(priceText.replace(/\D/g, ''), 10)
    if (!Number.isNaN(num)) {
      setForm((f) => ({ ...f, price: priceText, price_value: num }))
    } else {
      setForm((f) => ({ ...f, price: priceText }))
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.image?.trim()) {
      setError('Gambar wajib diisi (URL atau upload).')
      return
    }
    setSaving(true)
    setError(null)
    const { rating: _r, reviews: _rev, ...formRest } = form
    const payload = {
      ...formRest,
      image: form.image!.trim(),
      facilities: facilitiesText.split(',').map((s) => s.trim()).filter(Boolean),
      price_value: Number(form.price_value),
      distance_km: Number(form.distance_km),
      facilities_score: Number(form.facilities_score),
    }
    try {
      if (editingId) {
        await api.adminUpdateDestination(editingId, payload)
      } else {
        await api.adminCreateDestination(payload)
      }
      setEditingId(null)
      setForm(emptyForm())
      setFacilitiesText('')
      load()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Gagal menyimpan')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Hapus destinasi ini?')) return
    try {
      await api.adminDeleteDestination(id)
      load()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Gagal menghapus')
    }
  }

  const previewUrl = resolveMediaUrl(form.image)

  return (
    <div>
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="mb-4 text-sm text-[#2d5f3f] dark:text-green-400 hover:underline flex items-center gap-1"
        >
          ← Kembali ke Dashboard
        </button>
      )}
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
        Kelola Destinasi Wisata
      </h2>
      <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
        Tambah, edit, atau hapus data wisata (MySQL + SPK SAW/WP)
      </p>

        {error && (
          <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow border dark:border-gray-700">
            <div className="flex justify-between items-center mb-5">
              <h2 className="font-semibold text-lg dark:text-white">
                {editingId ? 'Edit Destinasi' : 'Tambah Destinasi'}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={openCreate}
                  className="text-sm text-gray-500 hover:underline"
                >
                  Batal edit
                </button>
              )}
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <Field label="Nama destinasi">
                <input
                  required
                  value={form.name || ''}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                  placeholder="Contoh: Bukit Sakura Kemiling"
                />
              </Field>

              <Field
                label="Deskripsi singkat"
              >
                <textarea
                  required
                  rows={3}
                  value={form.description || ''}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className={inputClass}
                  placeholder="Jelaskan keunikan destinasi..."
                />
              </Field>

              <Field
                label="Gambar destinasi"
              >
                <div className="flex gap-2 mb-2">
                  <button
                    type="button"
                    onClick={() => setImageMode('url')}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-medium border ${
                      imageMode === 'url'
                        ? 'bg-[#2d5f3f] text-white border-[#2d5f3f]'
                        : 'border-gray-300 dark:border-gray-600 dark:text-gray-300'
                    }`}
                  >
                    Link URL
                  </button>
                  <button
                    type="button"
                    onClick={() => setImageMode('upload')}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-medium border ${
                      imageMode === 'upload'
                        ? 'bg-[#2d5f3f] text-white border-[#2d5f3f]'
                        : 'border-gray-300 dark:border-gray-600 dark:text-gray-300'
                    }`}
                  >
                    Upload file
                  </button>
                </div>

                {imageMode === 'url' ? (
                  <input
                    value={form.image || ''}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    className={inputClass}
                    placeholder="https://contoh.com/gambar.jpg"
                  />
                ) : (
                  <div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFile}
                      disabled={uploading}
                      className="block w-full text-sm text-gray-600 dark:text-gray-400 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-[#2d5f3f] file:text-white"
                    />
                    {uploading && (
                      <p className="text-xs text-[#2d5f3f] mt-1 animate-pulse">
                        Mengunggah...
                      </p>
                    )}
                  </div>
                )}

                {previewUrl && (
                  <div className="mt-3">
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Pratinjau:
                    </p>
                    <img
                      src={previewUrl}
                      alt="Pratinjau"
                      className="h-28 w-full object-cover rounded-lg border dark:border-gray-600"
                      onError={(e) => {
                        ;(e.target as HTMLImageElement).style.display = 'none'
                      }}
                    />
                    <p className="text-xs text-gray-400 mt-1 truncate" title={form.image}>
                      {form.image}
                    </p>
                  </div>
                )}
              </Field>

              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Lokasi" hint="Alamat atau area wisata.">
                  <input
                    required
                    value={form.location || ''}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className={inputClass}
                    placeholder="Kemiling, Bandar Lampung"
                  />
                </Field>
              </div>

              <Field
                label="URL Google Maps"
                hint="Link share atau embed Google Maps (contoh: https://maps.google.com/... atau https://www.google.com/maps/embed?pb=...)"
              >
                <input
                  value={form.maps_url || ''}
                  onChange={(e) => setForm({ ...form, maps_url: e.target.value })}
                  className={inputClass}
                  placeholder="https://www.google.com/maps/..."
                />
              </Field>

              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Kategori wisata">
                  <select
                    value={form.category || 'pantai'}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className={inputClass}
                  >
                    {['pantai', 'gunung', 'edukasi', 'budaya', 'kuliner', 'danau', 'penginapan'].map(
                      (c) => (
                        <option key={c} value={c}>
                          {c.charAt(0).toUpperCase() + c.slice(1)}
                        </option>
                      )
                    )}
                  </select>
                </Field>
                {form.category === 'penginapan' && (
                  <Field label="Tipe penginapan" hint="Hotel, Villa, Homestay, Resort, dll.">
                    <input
                      value={form.lodging_type || ''}
                      onChange={(e) => setForm({ ...form, lodging_type: e.target.value })}
                      className={inputClass}
                      placeholder="Hotel"
                    />
                  </Field>
                )}
              </div>

              <p className="text-xs font-semibold text-[#2d5f3f] dark:text-green-400 uppercase tracking-wide pt-1">
                Data Filter Advanced — Ulasan
              </p>

              <div className="rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50/80 dark:bg-emerald-900/20 p-4 space-y-3">
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Rating &amp; popularitas untuk SPK dihitung otomatis dari ulasan pengguna
                  (setelah booking disetujui dan selesai).
                </p>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="bg-white dark:bg-gray-900 rounded-lg px-3 py-2 border dark:border-gray-600">
                    <p className="text-xs text-gray-500">Rating rata-rata</p>
                    <p className="text-lg font-bold text-[#2d5f3f] dark:text-green-400">
                      ⭐ {editingId ? reviewStats.rating.toFixed(1) : '0.0'}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-lg px-3 py-2 border dark:border-gray-600">
                    <p className="text-xs text-gray-500">Jumlah ulasan</p>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                      {editingId ? reviewStats.reviews : 0}
                    </p>
                  </div>
                </div>

                {editingId ? (
                  <div>
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200 mb-2">
                      Ulasan dari pengguna
                    </p>
                    {reviewsLoading ? (
                      <p className="text-xs text-gray-500">Memuat ulasan...</p>
                    ) : destinationReviews.length === 0 ? (
                      <p className="text-xs text-gray-500">
                        Belum ada ulasan untuk destinasi ini.
                      </p>
                    ) : (
                      <ul className="space-y-2 max-h-48 overflow-y-auto">
                        {destinationReviews.map((r) => (
                          <li
                            key={r.id}
                            className="text-xs bg-white dark:bg-gray-900 rounded-lg p-3 border dark:border-gray-600"
                          >
                            <div className="flex justify-between gap-2 mb-1">
                              <span className="font-medium dark:text-white">
                                {r.user?.name}
                              </span>
                              <span className="text-yellow-600">{'★'.repeat(r.rating)}</span>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 line-clamp-3">
                              {r.comment}
                            </p>
                            <p className="text-gray-400 mt-1">
                              {new Date(r.created_at).toLocaleDateString('id-ID')}
                            </p>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-gray-500">
                    Simpan destinasi terlebih dahulu untuk melihat ulasan pengguna di sini.
                  </p>
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <Field
                  label="Harga tiket (tampilan)"
                  hint="Teks yang dilihat pengguna, misalnya Rp 25.000."
                >
                  <input
                    required
                    value={form.price || ''}
                    onChange={(e) => syncPriceValue(e.target.value)}
                    className={inputClass}
                    placeholder="Rp 25.000"
                  />
                </Field>
                <Field
                  label="Harga tiket (angka Rupiah)"
                  hint="Tanpa titik/koma — dipakai perhitungan SPK (kriteria Cost: lebih murah lebih baik)."
                >
                  <input
                    type="number"
                    required
                    min={0}
                    value={form.price_value ?? ''}
                    onChange={(e) =>
                      setForm({ ...form, price_value: +e.target.value })
                    }
                    className={inputClass}
                    placeholder="25000"
                  />
                </Field>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <Field
                  label="Jarak dari pusat kota (km)"
                  hint="Kriteria Cost di SPK: jarak lebih dekat lebih baik."
                >
                  <input
                    type="number"
                    required
                    min={0}
                    step={0.1}
                    value={form.distance_km ?? ''}
                    onChange={(e) =>
                      setForm({ ...form, distance_km: +e.target.value })
                    }
                    className={inputClass}
                    placeholder="Contoh: 8.5"
                  />
                </Field>
                <Field
                  label="Skor fasilitas"
                  hint="Skala 1–5 (kriteria Benefit): kelengkapan fasilitas wisata."
                >
                  <input
                    type="number"
                    required
                    min={1}
                    max={5}
                    value={form.facilities_score ?? ''}
                    onChange={(e) =>
                      setForm({ ...form, facilities_score: +e.target.value })
                    }
                    className={inputClass}
                    placeholder="1 = minim, 5 = sangat lengkap"
                  />
                </Field>
              </div>

              <Field
                label="Daftar fasilitas"
                hint="Pisahkan dengan koma. Contoh: Parkir, Toilet, Cafe"
              >
                <input
                  value={facilitiesText}
                  onChange={(e) => setFacilitiesText(e.target.value)}
                  className={inputClass}
                  placeholder="Parkir, Toilet, Mushola, Warung"
                />
              </Field>

              <Field label="Jam operasional" hint="Contoh: 06:00 - 18:00">
                <input
                  required
                  value={form.open_hours || ''}
                  onChange={(e) => setForm({ ...form, open_hours: e.target.value })}
                  className={inputClass}
                  placeholder="08:00 - 17:00"
                />
              </Field>

              <button
                type="submit"
                disabled={saving || uploading}
                className="w-full py-2.5 bg-[#2d5f3f] text-white rounded-lg font-medium disabled:opacity-50 hover:bg-[#234a32] transition"
              >
                {saving ? 'Menyimpan...' : editingId ? 'Perbarui Destinasi' : 'Simpan Destinasi'}
              </button>
            </form>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow border dark:border-gray-700 overflow-hidden">
            <div className="p-4 border-b dark:border-gray-700 flex justify-between">
              <h2 className="font-semibold dark:text-white">Daftar Wisata</h2>
              <button
                type="button"
                onClick={openCreate}
                className="text-sm bg-[#2d5f3f] text-white px-3 py-1 rounded-lg"
              >
                + Baru
              </button>
            </div>
            {loading ? (
              <p className="p-6 text-gray-500">Memuat...</p>
            ) : (
              <ul className="divide-y dark:divide-gray-700 max-h-[700px] overflow-y-auto">
                {list.map((d) => (
                  <li
                    key={d.id}
                    className="p-4 flex gap-3 hover:bg-gray-50 dark:hover:bg-gray-700/50"
                  >
                    <img
                      src={resolveMediaUrl(d.image)}
                      alt=""
                      className="w-12 h-12 rounded object-cover shrink-0 bg-gray-200 dark:bg-gray-600"
                    />
                    <div className="flex-1 min-w-0 flex justify-between gap-2">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white truncate">
                          {d.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {d.category} · {d.price}
                        </p>
                      </div>
                      <div className="flex flex-col gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => openEdit(d)}
                          className="text-xs text-blue-600 dark:text-blue-400"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(d.id)}
                          className="text-xs text-red-600"
                        >
                          Hapus
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
    </div>
  )
}
