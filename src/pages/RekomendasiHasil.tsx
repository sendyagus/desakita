import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { api, ApiError, type SpkRankingItem, type SpkResult, type SpkWeights } from '../lib/api'

type SortKey = 'combined' | 'saw' | 'wp'

interface LocationState {
  weights: SpkWeights
  category?: string
  search?: string
}

function rankBadge(rank: number) {
  if (rank === 1) return '🥇 Ranking 1'
  if (rank === 2) return '🥈 Ranking 2'
  if (rank === 3) return '🥉 Ranking 3'
  return `#${rank}`
}

export default function RekomendasiHasil() {
  const location = useLocation()
  const navigate = useNavigate()
  const state = location.state as LocationState | null

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<SpkResult | null>(null)
  const [sortBy, setSortBy] = useState<SortKey>('combined')
  const [showCalc, setShowCalc] = useState(false)

  useEffect(() => {
    if (!state?.weights) {
      navigate('/wisata', { replace: true })
      return
    }

    setLoading(true)
    setError(null)

    const timer = setTimeout(() => {
      api
        .spkRecommend(state.weights, state.category, state.search)
        .then(setResult)
        .catch((err) =>
          setError(
            err instanceof ApiError ? err.message : 'Gagal menghitung rekomendasi'
          )
        )
        .finally(() => setLoading(false))
    }, 800)

    return () => clearTimeout(timer)
  }, [state, navigate])

  const sortedRankings = useMemo(() => {
    if (!result?.rankings.length) return []
    const list = [...result.rankings]
    if (sortBy === 'saw') list.sort((a, b) => b.saw_score - a.saw_score)
    else if (sortBy === 'wp') list.sort((a, b) => b.wp_score - a.wp_score)
    else list.sort((a, b) => a.rank - b.rank)
    return list.map((item, idx) => ({ ...item, displayRank: idx + 1 }))
  }, [result, sortBy])

  if (!state?.weights) return null

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link
            to="/wisata"
            className="text-[#2d5f3f] dark:text-green-400 hover:underline text-sm"
          >
            ← Kembali ke Wisata
          </Link>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-2">
            Hasil Rekomendasi Wisata
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
            Metode SAW & WP · Bobot dinormalisasi otomatis
          </p>
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="w-14 h-14 border-4 border-[#2d5f3f] border-t-transparent rounded-full animate-spin" />
            <p className="mt-4 text-gray-600 dark:text-gray-400 animate-pulse">
              Menghitung ranking SAW & WP...
            </p>
          </div>
        )}

        {error && !loading && (
          <div className="bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 p-4 rounded-lg">
            {error}
          </div>
        )}

        {!loading && !error && result?.empty && (
          <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-xl">
            <span className="text-5xl">🔍</span>
            <p className="mt-4 text-gray-600 dark:text-gray-400">
              Tidak ada wisata yang cocok dengan filter Anda.
            </p>
            <Link
              to="/wisata"
              className="inline-block mt-4 text-[#2d5f3f] dark:text-green-400 font-medium"
            >
              Ubah kriteria
            </Link>
          </div>
        )}

        {!loading && !error && result && !result.empty && (
          <>
            <div className="flex flex-wrap gap-3 mb-6 items-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">Urutkan:</span>
              {(
                [
                  ['combined', 'Ranking Gabungan'],
                  ['saw', 'Nilai SAW Tertinggi'],
                  ['wp', 'Nilai WP Tertinggi'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSortBy(key)}
                  className={`px-3 py-1.5 rounded-full text-sm transition ${
                    sortBy === key
                      ? 'bg-[#2d5f3f] text-white'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600'
                  }`}
                >
                  {label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setShowCalc((s) => !s)}
                className="ml-auto text-sm text-[#2d5f3f] dark:text-green-400 underline"
              >
                {showCalc ? 'Sembunyikan' : 'Tampilkan'} perhitungan
              </button>
            </div>

            <div className="space-y-6 mb-10">
              {sortedRankings.map((item) => (
                <RankingCard key={item.id} item={item} />
              ))}
            </div>

            {showCalc && <CalculationTables result={result} />}
          </>
        )}
      </div>
    </div>
  )
}

function RankingCard({
  item,
}: {
  item: SpkRankingItem & { displayRank?: number }
}) {
  const rank = item.displayRank ?? item.rank
  const topFacilities = item.facilities.slice(0, 3).join(', ')

  return (
    <article className="bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row">
      <div className="relative md:w-72 shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-48 md:h-full object-cover"
        />
        <span
          className={`absolute top-3 left-3 px-3 py-1 rounded-full text-sm font-bold shadow ${
            rank <= 3
              ? 'bg-yellow-400 text-yellow-900'
              : 'bg-white/90 text-gray-800'
          }`}
        >
          {rankBadge(rank)}
        </span>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{item.name}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">📍 {item.location}</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 text-sm">
          <div>
            <span className="text-gray-500 dark:text-gray-400 block">Rating</span>
            <span className="font-semibold text-gray-900 dark:text-white">⭐ {item.rating}</span>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-400 block">Harga</span>
            <span className="font-semibold text-gray-900 dark:text-white">{item.price}</span>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-400 block">Jarak</span>
            <span className="font-semibold text-gray-900 dark:text-white">
              {item.distance_km} km
            </span>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-400 block">SAW / WP</span>
            <span className="font-semibold text-[#2d5f3f] dark:text-green-400">
              {item.saw_score.toFixed(4)} / {item.wp_score.toFixed(4)}
            </span>
          </div>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-3">
          <strong>Fasilitas:</strong> {topFacilities}
          {item.facilities.length > 3 ? '...' : ''}
        </p>
        <div className="flex flex-wrap gap-3 mt-4 mt-auto pt-4">
          <Link
            to={`/wisata/${item.id}`}
            className="px-4 py-2 border-2 border-[#2d5f3f] text-[#2d5f3f] dark:text-green-400 dark:border-green-400 rounded-lg text-sm font-medium hover:bg-[#e8f0e8] dark:hover:bg-gray-700 transition"
          >
            Detail Wisata
          </Link>
          <Link
            to={`/wisata/${item.id}`}
            state={{ booking: true }}
            className="px-4 py-2 bg-[#2d5f3f] text-white rounded-lg text-sm font-medium hover:bg-[#234a32] transition"
          >
            Booking Sekarang
          </Link>
        </div>
      </div>
    </article>
  )
}

function CalculationTables({ result }: { result: SpkResult }) {
  const calc = result.calculation

  return (
    <section className="bg-white dark:bg-gray-800 rounded-2xl p-6 border dark:border-gray-700 overflow-x-auto">
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
        Transparansi Perhitungan SPK
      </h2>

      <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Bobot pengguna (1–5)</h3>
      <WeightsTable weights={calc.user_weights} />

      <h3 className="font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-2">
        Bobot normalisasi
      </h3>
      <WeightsTable weights={calc.normalized_weights} decimals />

      <h3 className="font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-2">
        Matriks keputusan
      </h3>
      <MatrixTable matrix={calc.decision_matrix} />

      <h3 className="font-semibold text-gray-800 dark:text-gray-200 mt-6 mb-2">
        Hasil normalisasi SAW
      </h3>
      <NormalizedTable matrix={calc.normalized_matrix_saw} names={calc.decision_matrix} />

      <div className="grid md:grid-cols-2 gap-6 mt-6">
        <div>
          <h3 className="font-semibold mb-2 dark:text-white">Ranking SAW</h3>
          <ScoreTable rows={calc.saw_ranking} />
        </div>
        <div>
          <h3 className="font-semibold mb-2 dark:text-white">Ranking WP</h3>
          <ScoreTable rows={calc.wp_ranking} />
        </div>
      </div>
    </section>
  )
}

function WeightsTable({
  weights,
  decimals = false,
}: {
  weights: Record<string, number> | import('../lib/api').SpkWeights
  decimals?: boolean
}) {
  const labels: Record<string, string> = {
    harga: 'Harga Tiket',
    rating: 'Rating',
    fasilitas: 'Fasilitas',
    jarak: 'Jarak',
    popularitas: 'Popularitas',
  }
  return (
    <table className="w-full text-sm border dark:border-gray-600">
      <tbody>
        {Object.entries(weights).map(([k, v]) => (
          <tr key={k} className="border-b dark:border-gray-600">
            <td className="p-2 dark:text-gray-300">{labels[k] || k}</td>
            <td className="p-2 font-mono dark:text-white">
              {decimals ? Number(v).toFixed(4) : v}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function MatrixTable({
  matrix,
}: {
  matrix: { id: number; name: string; values: Record<string, number> }[]
}) {
  if (!matrix.length) return null
  const keys = Object.keys(matrix[0].values)
  return (
    <table className="w-full text-xs md:text-sm border dark:border-gray-600">
      <thead>
        <tr className="bg-gray-100 dark:bg-gray-700">
          <th className="p-2 text-left dark:text-white">Alternatif</th>
          {keys.map((k) => (
            <th key={k} className="p-2 capitalize dark:text-white">
              {k}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {matrix.map((row) => (
          <tr key={row.id} className="border-t dark:border-gray-600">
            <td className="p-2 dark:text-gray-300">{row.name}</td>
            {keys.map((k) => (
              <td key={k} className="p-2 font-mono dark:text-white">
                {row.values[k]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function NormalizedTable(
  props: {
    matrix: Record<string, number>[]
    names: { id: number; name: string }[]
  }
) {
  const rows = props.matrix.map((vals, i) => ({
    name: props.names[i]?.name ?? `Alt ${i + 1}`,
    values: vals,
  }))
  return <MatrixTable matrix={rows.map((r, i) => ({ id: i, name: r.name, values: r.values }))} />
}

function ScoreTable({
  rows,
}: {
  rows: { rank: number; name: string; score: number }[]
}) {
  return (
    <table className="w-full text-sm border dark:border-gray-600">
      <thead>
        <tr className="bg-gray-100 dark:bg-gray-700">
          <th className="p-2 dark:text-white">Rank</th>
          <th className="p-2 dark:text-white">Nama</th>
          <th className="p-2 dark:text-white">Skor</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.rank} className="border-t dark:border-gray-600">
            <td className="p-2 dark:text-gray-300">{r.rank}</td>
            <td className="p-2 dark:text-gray-300">{r.name}</td>
            <td className="p-2 font-mono dark:text-white">{r.score}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
