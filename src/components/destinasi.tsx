interface Destination {
  id: number
  name: string
  description: string
  image: string
  location: string
  category: string
}

interface DestinasiProps {
  destinations: Destination[]
}

export default function Destinasi({ destinations }: DestinasiProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
        Destinasi Populer
      </h2>
      
      {destinations.length === 0 ? (
        <div className="text-center py-16">
          <svg
            className="w-24 h-24 mx-auto text-gray-300 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            Tidak ada destinasi ditemukan
          </h3>
          <p className="text-gray-500">
            Coba ubah kata kunci atau filter pencarian Anda
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <div
              key={destination.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
            >
              <img
                src={destination.image}
                alt={destination.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {destination.name}
                  </h3>
                  <span className="text-sm text-primary-600 font-medium">
                    {destination.location}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{destination.description}</p>
                <button className="w-full bg-primary-600 text-white py-2 rounded-md hover:bg-primary-700 transition">
                  Lihat Detail
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
