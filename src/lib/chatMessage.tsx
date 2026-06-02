import { Link } from 'react-router-dom'

const MARKER_REGEX = /\[\[(wisata|booking):(\d+)\|([^\]]+)\]\]/g

export interface ChatRecommendation {
  id: number
  name: string
}

type Segment =
  | { type: 'text'; content: string }
  | { type: 'wisata'; id: number; name: string }
  | { type: 'booking'; id: number; name: string }

export function parseChatSegments(text: string): Segment[] {
  const segments: Segment[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null

  const re = new RegExp(MARKER_REGEX.source, 'g')
  while ((match = re.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: 'text', content: text.slice(lastIndex, match.index) })
    }
    const kind = match[1] as 'wisata' | 'booking'
    const id = parseInt(match[2], 10)
    const name = match[3]
    segments.push({ type: kind, id, name })
    lastIndex = match.index + match[0].length
  }

  if (lastIndex < text.length) {
    segments.push({ type: 'text', content: text.slice(lastIndex) })
  }

  return segments
}

export function ChatMessageBody({
  text,
  recommendations,
}: {
  text: string
  recommendations?: ChatRecommendation[]
}) {
  const segments = parseChatSegments(text)
  const hasMarkers = segments.some((s) => s.type !== 'text')
  const bookingItems = [
    ...new Map(
      segments
        .filter((s): s is Extract<Segment, { type: 'booking' }> => s.type === 'booking')
        .map((s) => [s.id, s.name] as const)
    ).entries(),
  ]

  return (
    <div className="space-y-2">
      <p className="text-sm whitespace-pre-wrap break-words">
        {segments.map((seg, i) => {
          if (seg.type === 'text') {
            return <span key={i}>{seg.content}</span>
          }
          if (seg.type === 'wisata') {
            return (
              <Link
                key={i}
                to={`/wisata/${seg.id}`}
                className="inline-flex items-center gap-0.5 text-[#2d5f3f] font-semibold underline hover:text-[#234a32] mx-0.5"
              >
                📍 {seg.name}
              </Link>
            )
          }
          return (
            <Link
              key={i}
              to={`/wisata/${seg.id}`}
              state={{ openBooking: true }}
              className="inline-flex items-center gap-0.5 text-amber-700 font-semibold underline hover:text-amber-900 mx-0.5"
            >
              🏨 {seg.name}
            </Link>
          )
        })}
      </p>

      {!hasMarkers && recommendations && recommendations.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1">
          {recommendations.map((r) => (
            <Link
              key={r.id}
              to={`/wisata/${r.id}`}
              className="text-xs bg-[#e8f0e8] text-[#2d5f3f] px-2.5 py-1 rounded-full hover:bg-[#d4e8d4] font-medium"
            >
              📍 {r.name}
            </Link>
          ))}
        </div>
      )}

      {(hasMarkers || (recommendations && recommendations.length > 0)) && (
        <div className="flex flex-wrap gap-2 border-t border-gray-100 mt-2 pt-2">
          {[
            ...new Map(
              [
                ...segments
                  .filter((s): s is Extract<Segment, { type: 'wisata' | 'booking' }> =>
                    s.type === 'wisata' || s.type === 'booking'
                  )
                  .map((s) => [s.id, s.name] as const),
                ...(recommendations ?? []).map((r) => [r.id, r.name] as const),
              ]
            ).entries(),
          ].map(([destId, name]) => (
            <span key={destId} className="flex gap-1">
              <Link
                to={`/wisata/${destId}`}
                className="text-xs px-2.5 py-1 rounded-lg border border-[#2d5f3f] text-[#2d5f3f] hover:bg-[#e8f0e8]"
              >
                {name}
              </Link>
              <Link
                to={`/wisata/${destId}`}
                state={{ openBooking: true }}
                className="text-xs px-2.5 py-1 rounded-lg bg-[#2d5f3f] text-white hover:bg-[#234a32]"
              >
                Booking
              </Link>
            </span>
          ))}
        </div>
      )}

      {bookingItems.length > 0 && (
        <div className="border-t border-gray-100 mt-2 pt-3 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
            Rekomendasi Booking
          </p>
          <div className="grid gap-2">
            {bookingItems.map(([destId, name]) => (
              <div
                key={destId}
                className="rounded-xl border border-amber-200 bg-amber-50/60 p-3"
              >
                <p className="text-sm font-semibold text-amber-900">🏨 {name}</p>
                <p className="text-xs text-amber-800 mt-1">
                  Cocok untuk booking sekarang. Lihat detail atau lanjut proses booking.
                </p>
                <div className="flex gap-2 mt-3">
                  <Link
                    to={`/wisata/${destId}`}
                    className="text-xs px-2.5 py-1 rounded-lg border border-amber-700 text-amber-800 hover:bg-amber-100"
                  >
                    Detail
                  </Link>
                  <Link
                    to={`/wisata/${destId}`}
                    state={{ openBooking: true, accommodation_id: destId }}
                    className="text-xs px-2.5 py-1 rounded-lg bg-amber-600 text-white hover:bg-amber-700"
                  >
                    Booking Sekarang
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
