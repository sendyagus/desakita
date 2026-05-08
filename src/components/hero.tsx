import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

interface HeroProps {
  onSearch?: (searchTerm: string, category: string) => void
}

export default function Hero({ onSearch }: HeroProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('semua')
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&auto=format&fit=crop',
      alt: 'Pantai Indonesia'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&auto=format&fit=crop',
      alt: 'Gunung Indonesia'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=1920&auto=format&fit=crop',
      alt: 'Desa Tradisional'
    }
  ]

  // Auto slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [slides.length])

  // Handle search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (onSearch) {
      onSearch(searchTerm, category)
    }
  }

  // Handle real-time search
  useEffect(() => {
    if (onSearch) {
      onSearch(searchTerm, category)
    }
  }, [searchTerm, category, onSearch])

  return (
    <div className="relative h-[600px] overflow-hidden">
      {/* Carousel Images */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            className="w-full h-full object-cover"
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
              Jelajahi Keindahan Desa Indonesia
            </h1>
            <p className="text-xl md:text-2xl mb-8 drop-shadow-md">
              Temukan destinasi wisata desa yang menakjubkan di seluruh nusantara
            </p>

            {/* Search Bar */}
            <div className="max-w-4xl mx-auto mb-8">
              <form onSubmit={handleSearch} className="bg-white rounded-lg shadow-2xl p-2 flex flex-col md:flex-row gap-2">
                {/* Category Filter */}
                <div className="flex-shrink-0">
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full md:w-48 px-4 py-3 text-gray-700 bg-gray-50 border-0 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2d5f3f]"
                  >
                    <option value="semua">Semua Kategori</option>
                    <option value="pantai">Pantai</option>
                    <option value="gunung">Gunung</option>
                    <option value="air terjun">Air Terjun</option>
                    <option value="desa">Desa Tradisional</option>
                    <option value="danau">Danau</option>
                    <option value="hutan">Hutan</option>
                  </select>
                </div>

                {/* Search Input */}
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Cari destinasi wisata..."
                    className="w-full px-4 py-3 text-gray-700 bg-gray-50 border-0 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2d5f3f] pr-12"
                  />
                  <svg
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>

                {/* Search Button */}
                <button
                  type="submit"
                  className="bg-[#2d5f3f] text-white px-8 py-3 rounded-md font-semibold hover:bg-[#234a32] transition shadow-md flex-shrink-0"
                >
                  Cari
                </button>
              </form>
            </div>

            <Link
              to="/register"
              className="inline-block bg-white text-[#2d5f3f] px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition shadow-lg"
            >
              Mulai Petualangan
            </Link>
          </div>
        </div>
      </div>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide
                ? 'bg-white w-8'
                : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
