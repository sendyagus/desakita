import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

interface Accommodation {
  id: number
  name: string
  type: string
  price: string
  rating: number
  image: string
  distance: string
  facilities: string[]
}

export default function WisataDetail() {
  const { id } = useParams()
  const [selectedImage, setSelectedImage] = useState(0)
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [selectedAccommodation, setSelectedAccommodation] = useState<Accommodation | null>(null)

  // Mock data - in real app, fetch based on id
  const destination = {
    id: 1,
    name: 'Bukit Sakura Kemiling',
    description: 'Bukit Sakura Kemiling adalah destinasi wisata alam yang menawarkan pemandangan spektakuler kota Bandar Lampung dari ketinggian. Tempat ini sangat populer untuk menikmati sunset dan sunrise dengan latar belakang pegunungan yang indah.',
    fullDescription: `Bukit Sakura Kemiling merupakan salah satu destinasi wisata favorit di Bandar Lampung yang menawarkan pengalaman tak terlupakan. Terletak di ketinggian yang strategis, tempat ini memberikan panorama 360 derajat kota Bandar Lampung yang memukau.

Pengunjung dapat menikmati berbagai aktivitas seperti berfoto di spot-spot instagramable, bersantai di cafe dengan pemandangan kota, atau sekadar menikmati udara sejuk pegunungan. Fasilitas yang tersedia sangat lengkap dan terawat dengan baik.

Waktu terbaik untuk berkunjung adalah saat sore hari menjelang sunset, dimana langit berubah warna menjadi jingga keemasan yang sangat indah. Tempat ini juga cocok untuk dikunjungi bersama keluarga, teman, atau pasangan.`,
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&auto=format&fit=crop'
    ],
    location: 'Kemiling, Bandar Lampung',
    category: 'Gunung',
    rating: 4.9,
    reviews: 312,
    price: 'Rp 15.000',
    openHours: '05:00 - 19:00',
    facilities: [
      { icon: '🅿️', name: 'Area Parkir Luas' },
      { icon: '☕', name: 'Cafe & Restoran' },
      { icon: '📸', name: 'Spot Foto Instagramable' },
      { icon: '🚻', name: 'Toilet Bersih' },
      { icon: '🕌', name: 'Mushola' },
      { icon: '🏪', name: 'Toko Souvenir' },
      { icon: '🎭', name: 'Viewing Deck' },
      { icon: '🔒', name: 'Area Aman' }
    ],
    coordinates: {
      lat: -5.3971,
      lng: 105.2668
    },
    tips: [
      'Datang saat sore hari untuk menikmati sunset terbaik',
      'Bawa jaket karena udara cukup sejuk di malam hari',
      'Gunakan alas kaki yang nyaman untuk berjalan',
      'Jangan lupa membawa kamera untuk mengabadikan momen',
      'Cek cuaca sebelum berkunjung untuk pengalaman terbaik'
    ],
    activities: [
      'Menikmati pemandangan sunset dan sunrise',
      'Berfoto di berbagai spot instagramable',
      'Bersantai di cafe dengan view kota',
      'Trekking ringan di sekitar area',
      'Piknik bersama keluarga'
    ]
  }

  const accommodations: Accommodation[] = [
    {
      id: 1,
      name: 'Hotel Bukit Raya',
      type: 'Hotel',
      price: 'Rp 350.000',
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&auto=format&fit=crop',
      distance: '2.5 km dari lokasi',
      facilities: ['WiFi', 'AC', 'Breakfast', 'Pool']
    },
    {
      id: 2,
      name: 'Villa Kemiling View',
      type: 'Villa',
      price: 'Rp 800.000',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=400&auto=format&fit=crop',
      distance: '1.8 km dari lokasi',
      facilities: ['WiFi', 'Kitchen', 'BBQ', 'Garden']
    },
    {
      id: 3,
      name: 'Homestay Sakura',
      type: 'Homestay',
      price: 'Rp 200.000',
      rating: 4.3,
      image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400&auto=format&fit=crop',
      distance: '3.2 km dari lokasi',
      facilities: ['WiFi', 'Breakfast', 'Parking']
    },
    {
      id: 4,
      name: 'Resort Puncak Indah',
      type: 'Resort',
      price: 'Rp 1.200.000',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&auto=format&fit=crop',
      distance: '4.0 km dari lokasi',
      facilities: ['WiFi', 'AC', 'Pool', 'Spa', 'Restaurant']
    }
  ]

  const reviews = [
    {
      id: 1,
      name: 'Budi Santoso',
      rating: 5,
      date: '2 hari yang lalu',
      comment: 'Pemandangannya luar biasa! Sunset di sini benar-benar indah. Tempatnya bersih dan fasilitasnya lengkap. Sangat recommended!',
      avatar: '👨'
    },
    {
      id: 2,
      name: 'Siti Nurhaliza',
      rating: 5,
      date: '1 minggu yang lalu',
      comment: 'Tempat yang sempurna untuk quality time bersama keluarga. Anak-anak sangat senang dan banyak spot foto yang bagus.',
      avatar: '👩'
    },
    {
      id: 3,
      name: 'Ahmad Rizki',
      rating: 4,
      date: '2 minggu yang lalu',
      comment: 'View-nya mantap, tapi saat weekend cukup ramai. Lebih baik datang di weekday untuk pengalaman yang lebih tenang.',
      avatar: '👨'
    }
  ]

  const handleBooking = (accommodation: Accommodation) => {
    setSelectedAccommodation(accommodation)
    setShowBookingModal(true)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-[#2d5f3f]">Beranda</Link>
            <span>/</span>
            <Link to="/wisata" className="hover:text-[#2d5f3f]">Wisata</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">{destination.name}</span>
          </div>
        </div>
      </div>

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
                <iframe
                  src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d${destination.coordinates.lat}!2d${destination.coordinates.lng}!3d${destination.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMjMnNDkuNiJTIDEwNcKwMTYnMDAuNSJF!5e0!3m2!1sen!2sid!4v1234567890`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Location Map"
                ></iframe>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <p className="text-gray-600">{destination.location}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${destination.coordinates.lat},${destination.coordinates.lng}`}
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4">⭐ Review Pengunjung</h2>
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div key={review.id} className="border-b border-gray-200 pb-4 last:border-0">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                        {review.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-semibold text-gray-900">{review.name}</h4>
                          <span className="text-sm text-gray-500">{review.date}</span>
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
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Booking Card */}
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4 mb-6">
              <div className="mb-4">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-3xl font-bold text-[#2d5f3f]">{destination.price}</span>
                  <span className="text-gray-600">/orang</span>
                </div>
                <p className="text-sm text-gray-600">Harga tiket masuk</p>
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

              <button className="w-full bg-[#2d5f3f] text-white py-3 rounded-lg hover:bg-[#234a32] transition font-semibold mb-3">
                Beli Tiket Sekarang
              </button>
              
              <button className="w-full border-2 border-[#2d5f3f] text-[#2d5f3f] py-3 rounded-lg hover:bg-[#2d5f3f] hover:text-white transition font-semibold">
                Hubungi Kami
              </button>
            </div>

            {/* Accommodations */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">🏨 Penginapan Terdekat</h3>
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
                      <span className="font-bold text-[#2d5f3f]">{accommodation.price}</span>
                      <button
                        onClick={() => handleBooking(accommodation)}
                        className="bg-[#2d5f3f] text-white px-4 py-2 rounded-lg text-sm hover:bg-[#234a32] transition"
                      >
                        Booking
                      </button>
                    </div>
                  </div>
                ))}
              </div>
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

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d5f3f]"
                  placeholder="Masukkan nama lengkap"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">No. Telepon</label>
                <input
                  type="tel"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d5f3f]"
                  placeholder="08xxxxxxxxxx"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Check-in</label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d5f3f]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Check-out</label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d5f3f]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Jumlah Tamu</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d5f3f]">
                  <option>1 Orang</option>
                  <option>2 Orang</option>
                  <option>3 Orang</option>
                  <option>4 Orang</option>
                  <option>5+ Orang</option>
                </select>
              </div>

              <div className="border-t pt-4">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-600">Total Harga</span>
                  <span className="text-2xl font-bold text-[#2d5f3f]">{selectedAccommodation.price}</span>
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#2d5f3f] text-white py-3 rounded-lg hover:bg-[#234a32] transition font-semibold"
                >
                  Konfirmasi Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
