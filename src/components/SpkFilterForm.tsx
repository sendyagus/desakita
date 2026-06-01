import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { SpkWeights } from '../lib/api'

const CRITERIA: { key: keyof SpkWeights; label: string; icon: string }[] = [
  { key: 'harga', label: 'Harga Tiket', icon: '💰' },
  { key: 'rating', label: 'Rating Pengunjung', icon: '⭐' },
  { key: 'fasilitas', label: 'Fasilitas', icon: '🏕️' },
  { key: 'jarak', label: 'Jarak Lokasi', icon: '📍' },
  { key: 'popularitas', label: 'Popularitas', icon: '🔥' },
]

const SPK_CATEGORIES = [
  { value: 'semua', label: 'Semua' },
  { value: 'pantai', label: 'Pantai' },
  { value: 'gunung', label: 'Gunung' },
  { value: 'edukasi', label: 'Edukasi' },
  { value: 'budaya', label: 'Budaya' },
  { value: 'kuliner', label: 'Kuliner' },
]

const DEFAULT_WEIGHTS: SpkWeights = {
  harga: 3,
  rating: 3,
  fasilitas: 3,
  jarak: 3,
  popularitas: 3,
}

interface SpkFilterFormProps {
  variant?: 'modal' | 'inline'
  onSuccess?: () => void
}

export default function SpkFilterForm({
  variant = 'inline',
  onSuccess,
}: SpkFilterFormProps) {
  const navigate = useNavigate()
  const [weights, setWeights] = useState<SpkWeights>(DEFAULT_WEIGHTS)
  const [category, setCategory] = useState('semua')
  const [search, setSearch] = useState('')

  const setWeight = (key: keyof SpkWeights, value: number) => {
    setWeights((w) => ({ ...w, [key]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSuccess?.()
    navigate('/wisata/rekomendasi', {
      state: { weights, category, search },
    })
  }

  const wrapperClass =
    variant === 'modal'
      ? ''
      : 'bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-[#2d5f3f]/20 dark:border-gray-700 p-6 md:p-8 mb-10'

  return (
    <section className={wrapperClass}>
      <div className="flex items-start gap-3 mb-6">
        <span className="text-3xl">🧠</span>
        <div>
          <h2
            id="spk-modal-title"
            className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white"
          >
            Rekomendasi Wisata Cerdas
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            SPK metode <strong>SAW</strong> & <strong>WP</strong> — prioritas kriteria (1–5)
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Kategori wisata
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
            >
              {SPK_CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Pencarian wisata
            </label>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama atau lokasi..."
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
            />
          </div>
        </div>

        <div className="space-y-5">
          {CRITERIA.map(({ key, label, icon }) => (
            <div key={key}>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-gray-800 dark:text-gray-200">
                  {icon} {label}
                </label>
                <span className="text-lg font-bold text-[#2d5f3f] dark:text-green-400 tabular-nums">
                  {weights[key]}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                step={1}
                value={weights[key]}
                onChange={(e) => setWeight(key, Number(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-[#2d5f3f] bg-gray-200 dark:bg-gray-600"
              />
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                <span>1 = Tidak Penting</span>
                <span>5 = Sangat Penting</span>
              </div>
            </div>
          ))}
        </div>

        <button
          type="submit"
          className="w-full py-3.5 bg-[#2d5f3f] hover:bg-[#234a32] text-white font-semibold rounded-xl transition shadow-md"
        >
          Cari Rekomendasi Wisata
        </button>
      </form>
    </section>
  )
}
