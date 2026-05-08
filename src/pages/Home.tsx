import Navbar from '../components/Navbar'
import Hero from '../components/hero'
import Destinasi from '../components/destinasi'
import { useState, useMemo } from 'react'

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('semua')

  const destinations = [
    {
      id: 1,
      name: 'Pantai Indah',
      description: 'Pantai dengan pemandangan sunset yang menakjubkan',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&auto=format&fit=crop',
      location: 'Bali',
      category: 'pantai'
    },
    {
      id: 2,
      name: 'Gunung Hijau',
      description: 'Pendakian dengan pemandangan alam yang memukau',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop',
      location: 'Jawa Timur',
      category: 'gunung'
    },
    {
      id: 3,
      name: 'Air Terjun Pelangi',
      description: 'Air terjun alami dengan kolam jernih',
      image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800&auto=format&fit=crop',
      location: 'Sumatera',
      category: 'air terjun'
    },
    {
      id: 4,
      name: 'Desa Tradisional',
      description: 'Pengalaman budaya dan tradisi lokal',
      image: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&auto=format&fit=crop',
      location: 'Yogyakarta',
      category: 'desa'
    },
    {
      id: 5,
      name: 'Danau Biru',
      description: 'Danau dengan air biru kristal yang menenangkan',
      image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&auto=format&fit=crop',
      location: 'Sulawesi',
      category: 'danau'
    },
    {
      id: 6,
      name: 'Hutan Pinus',
      description: 'Hutan pinus yang sejuk dan instagramable',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&auto=format&fit=crop',
      location: 'Jawa Tengah',
      category: 'hutan'
    }
  ]

  // Filter destinations based on search term and category
  const filteredDestinations = useMemo(() => {
    return destinations.filter((destination) => {
      const matchesSearch = 
        destination.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        destination.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        destination.location.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesCategory = 
        category === 'semua' || destination.category === category

      return matchesSearch && matchesCategory
    })
  }, [searchTerm, category])

  const handleSearch = (term: string, cat: string) => {
    setSearchTerm(term)
    setCategory(cat)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <Hero onSearch={handleSearch} />

      {/* Destinations Section */}
      <Destinasi destinations={filteredDestinations} />

      {/* Features Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Mengapa Memilih DesaKita?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Destinasi Terpercaya</h3>
              <p className="text-gray-600">Semua destinasi telah diverifikasi dan aman untuk dikunjungi</p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Harga Terjangkau</h3>
              <p className="text-gray-600">Nikmati wisata berkualitas dengan harga yang ramah di kantong</p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Komunitas Aktif</h3>
              <p className="text-gray-600">Bergabung dengan ribuan traveler lainnya dan berbagi pengalaman</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2026 DesaKita. Semua hak dilindungi.</p>
        </div>
      </footer>
    </div>
  )
}
