import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

interface Destination {
  id: number
  name: string
  description: string
  image: string
  location: string
  category: string
  rating: number
  reviews: number
  price: string
  facilities: string[]
  openHours: string
}

export default function Wisata() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('semua')
  const [selectedLocation, setSelectedLocation] = useState('semua')
  const [sortBy, setSortBy] = useState('popular')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const destinations: Destination[] = [
    {
      id: 1,
      name: 'Pantai Indah Kemiling',
      description: 'Pantai dengan pemandangan sunset yang menakjubkan dan pasir putih yang bersih. Cocok untuk keluarga dan foto-foto.',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&auto=format&fit=crop',
      location: 'Bali',
      category: 'pantai',
      rating: 4.8,
      reviews: 245,
      price: 'Rp 25.000',
      facilities: ['Parkir', 'Toilet', 'Mushola', 'Warung Makan'],
      openHours: '06:00 - 18:00'
    },
    {
      id: 2,
      name: 'Gunung Hijau Adventure',
      description: 'Pendakian dengan pemandangan alam yang memukau. Trek yang menantang dengan pemanduan profesional.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop',
      location: 'Jawa Timur',
      category: 'gunung',
      rating: 4.9,
      reviews: 189,
      price: 'Rp 50.000',
      facilities: ['Guide', 'Camping Area', 'Toilet', 'Pos Kesehatan'],
      openHours: '05:00 - 17:00'
    },
    {
      id: 3,
      name: 'Air Terjun Pelangi',
      description: 'Air terjun alami dengan kolam jernih yang menyegarkan. Spot foto instagramable dengan pelangi alami.',
      image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&auto=format&fit=crop',
      location: 'Sumatera',
      category: 'air terjun',
      rating: 4.7,
      reviews: 156,
      price: 'Rp 15.000',
      facilities: ['Parkir', 'Toilet', 'Gazebo', 'Area Piknik'],
      openHours: '07:00 - 17:00'
    },
    {
      id: 4,
      name: 'Desa Tradisional Nusantara',
      description: 'Pengalaman budaya dan tradisi lokal yang autentik. Belajar kerajinan tangan dan kuliner tradisional.',
      image: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&auto=format&fit=crop',
      location: 'Yogyakarta',
      category: 'desa',
      rating: 4.6,
      reviews: 203,
      price: 'Rp 30.000',
      facilities: ['Homestay', 'Workshop', 'Restoran', 'Toko Souvenir'],
      openHours: '08:00 - 20:00'
    },
    {
      id: 5,
      name: 'Danau Biru Kemiling',
      description: 'Danau dengan air biru kristal yang menenangkan. Aktivitas perahu dan memancing tersedia.',
      image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&auto=format&fit=crop',
      location: 'Sulawesi',
      category: 'danau',
      rating: 4.8,
      reviews: 178,
      price: 'Rp 20.000',
      facilities: ['Perahu', 'Pemancingan', 'Parkir', 'Cafe'],
      openHours: '06:00 - 18:00'
    },
    {
      id: 6,
      name: 'Hutan Pinus Asri',
      description: 'Hutan pinus yang sejuk dan instagramable. Spot foto dengan hammock dan dekorasi unik.',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&auto=format&fit=crop',
      location: 'Jawa Tengah',
      category: 'hutan',
      rating: 4.5,
      reviews: 267,
      price: 'Rp 10.000',
      facilities: ['Spot Foto', 'Parkir', 'Toilet', 'Warung'],
      openHours: '07:00 - 17:00'
    },
    {
      id: 7,
      name: 'Bukit Sakura Kemiling',
      description: 'Bukit dengan pemandangan kota yang spektakuler. Spot sunset terbaik di Kemiling.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop',
      location: 'Lampung',
      category: 'gunung',
      rating: 4.9,
      reviews: 312,
      price: 'Rp 15.000',
      facilities: ['Viewing Deck', 'Cafe', 'Parkir', 'Toilet'],
      openHours: '05:00 - 19:00'
    },
    {
      id: 8,
      name: 'Pantai Mutun',
      description: 'Pantai dengan ombak tenang, cocok untuk berenang dan snorkeling. Pemandangan pulau-pulau kecil.',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&auto=format&fit=crop',
      location: 'Lampung',
      category: 'pantai',
      rating: 4.7,
      reviews: 198,
      price: 'Rp 20.000',
      facilities: ['Snorkeling', 'Banana Boat', 'Parkir', 'Restoran'],
      openHours: '06:00 - 18:00'
    }
  ]

  const categories = [
    { value: 'semua', label: 'Semua Kategori', icon: '🌍' },
    { value: 'pantai', label: 'Pantai', icon: '🏖️' },
    { value: 'gunung', label: 'Gunung', icon: '🏔️' },
    { value: 'air terjun', label: 'Air Terjun', icon: '💦' },
    { value: 'desa', label: 'Desa', icon: '🏘️' },
    { value: 'danau', label: 'Danau', icon: '🌊' },
    { value: 'hutan', label: 'Hutan', icon: '🌲' }
  ]

  const locations = [
    { value: 'semua', label: 'Semua Lokasi' },
    { value: 'Lampung', label: 'Lampung' },
    { value: 'Bali', label: 'Bali' },
    { value: 'Jawa Timur', label: 'Jawa Timur' },
    { value: 'Jawa Tengah', label: 'Jawa Tengah' },
    { value: 'Yogyakarta', label: 'Yogyakarta' },
    { value: 'Sumatera', label: 'Sumatera' },
    { value: 'Sulawesi', label: 'Sulawesi' }
  ]

  // Filter and sort destinations
  const filteredDestinations = useMemo(() => {
    let filtered = destinations.filter((destination) => {
      const matchesSearch =
        destination.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        destination.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        destination.location.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesCategory =
        selectedCategory === 'semua' || destination.category === selectedCategory

      const matchesLocation =
        selectedLocation === 'semua' || destination.location === selectedLocation

      return matchesSearch && matchesCategory && matchesLocation
    })

    // Sort
    if (sortBy === 'popular') {
      filtered.sort((a, b) => b.reviews - a.reviews)
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating)
    } else if (sortBy === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name))
    } else if (sortBy === 'price-low') {
      filtered.sort((a, b) => {
        const priceA = parseInt(a.price.replace(/\D/g, ''))
        const priceB = parseInt(b.price.replace(/\D/g, ''))
        return priceA - priceB
      })
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => {
        const priceA = parseInt(a.price.replace(/\D/g, ''))
        const priceB = parseInt(b.price.replace(/\D/g, ''))
        return priceB - priceA
      })
    }

    return filtered
  }, [searchTerm, selectedCategory, selectedLocation, sortBy])

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-r from-[#2d5f3f] to-[#1a3a28] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Jelajahi Destinasi Wisata</h1>
          <p className="text-lg text-white/90">
            Temukan {destinations.length} destinasi wisata menakjubkan di seluruh Indonesia
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari destinasi wisata..."
                className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d5f3f] focus:border-transparent"
              />
              <svg
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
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
          </div>

          {/* Category Filter */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Kategori</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                    selectedCategory === category.value
                      ? 'bg-[#2d5f3f] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span className="mr-1">{category.icon}</span>
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          {/* Location and Sort */}
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d5f3f]"
              >
                {locations.map((location) => (
                  <option key={location.value} value={location.value}>
                    📍 {location.label}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d5f3f]"
              >
                <option value="popular">Paling Populer</option>
                <option value="rating">Rating Tertinggi</option>
                <option value="name">Nama A-Z</option>
                <option value="price-low">Harga Terendah</option>
                <option value="price-high">Harga Tertinggi</option>
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg ${
                  viewMode === 'grid'
                    ? 'bg-[#2d5f3f] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg ${
                  viewMode === 'list'
                    ? 'bg-[#2d5f3f] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Menampilkan <span className="font-semibold text-gray-900">{filteredDestinations.length}</span> destinasi
          </p>
        </div>

        {/* Destinations Grid/List */}
        {filteredDestinations.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg">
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
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Tidak ada destinasi ditemukan</h3>
            <p className="text-gray-500">Coba ubah filter atau kata kunci pencarian Anda</p>
          </div>
        ) : (
          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                : 'space-y-6'
            }
          >
            {filteredDestinations.map((destination) => (
              <div
                key={destination.id}
                className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow ${
                  viewMode === 'list' ? 'flex' : ''
                }`}
              >
                <img
                  src={destination.image}
                  alt={destination.name}
                  className={`object-cover ${
                    viewMode === 'list' ? 'w-64 h-full' : 'w-full h-48'
                  }`}
                />
                <div className="p-6 flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">{destination.name}</h3>
                    <span className="text-sm text-[#2d5f3f] font-semibold whitespace-nowrap ml-2">
                      {destination.price}
                    </span>
                  </div>

                  <div className="flex items-center mb-3">
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                      <span className="ml-1 text-sm font-semibold text-gray-900">{destination.rating}</span>
                      <span className="ml-1 text-sm text-gray-500">({destination.reviews} review)</span>
                    </div>
                    <span className="mx-2 text-gray-300">•</span>
                    <span className="text-sm text-gray-600">📍 {destination.location}</span>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{destination.description}</p>

                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {destination.facilities.slice(0, 3).map((facility, index) => (
                        <span
                          key={index}
                          className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                        >
                          {facility}
                        </span>
                      ))}
                      {destination.facilities.length > 3 && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          +{destination.facilities.length - 3} lainnya
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>🕐 {destination.openHours}</span>
                  </div>

                  <button className="w-full bg-[#2d5f3f] text-white py-2 rounded-lg hover:bg-[#234a32] transition font-medium">
                    <Link to={`/wisata/${destination.id}`} className="block">
                      Lihat Detail
                    </Link>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
