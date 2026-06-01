import Navbar from '../components/Navbar'

export default function Tentang() {
  const team = [
    {
      name: 'Ahmad Rizki',
      role: 'Founder & CEO',
      image: 'https://ui-avatars.com/api/?name=Ahmad+Rizki&background=2d5f3f&color=fff&size=200',
      description: 'Passionate tentang pariwisata Indonesia'
    },
    {
      name: 'Siti Nurhaliza',
      role: 'Head of Operations',
      image: 'https://ui-avatars.com/api/?name=Siti+Nurhaliza&background=2d5f3f&color=fff&size=200',
      description: 'Expert dalam manajemen destinasi wisata'
    },
    {
      name: 'Budi Santoso',
      role: 'Tech Lead',
      image: 'https://ui-avatars.com/api/?name=Budi+Santoso&background=2d5f3f&color=fff&size=200',
      description: 'Mengembangkan teknologi untuk pariwisata'
    },
    {
      name: 'Dewi Lestari',
      role: 'Marketing Director',
      image: 'https://ui-avatars.com/api/?name=Dewi+Lestari&background=2d5f3f&color=fff&size=200',
      description: 'Mempromosikan keindahan desa Indonesia'
    }
  ]

  const values = [
    {
      icon: '🌱',
      title: 'Berkelanjutan',
      description: 'Kami berkomitmen untuk pariwisata yang ramah lingkungan dan berkelanjutan'
    },
    {
      icon: '🤝',
      title: 'Kolaboratif',
      description: 'Bekerja sama dengan komunitas lokal untuk kesejahteraan bersama'
    },
    {
      icon: '💡',
      title: 'Inovatif',
      description: 'Menggunakan teknologi untuk meningkatkan pengalaman wisata'
    },
    {
      icon: '❤️',
      title: 'Autentik',
      description: 'Menjaga keaslian budaya dan tradisi lokal'
    }
  ]

  const stats = [
    { number: '100+', label: 'Destinasi Wisata' },
    { number: '50K+', label: 'Wisatawan Puas' },
    { number: '200+', label: 'Mitra Lokal' },
    { number: '4.9', label: 'Rating Pengguna' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-[#2d5f3f] to-[#1a3a28] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Tentang DesaKita</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Platform digital yang menghubungkan wisatawan dengan keindahan destinasi wisata desa di seluruh Indonesia
            </p>
          </div>
        </div>
        {/* Decorative wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#f9fafb"/>
          </svg>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="text-4xl font-bold text-[#2d5f3f] mb-2">{stat.number}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Story Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Cerita Kami</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                <strong className="text-[#2d5f3f]">DesaKita</strong> lahir dari kecintaan kami terhadap keindahan alam dan budaya Indonesia yang tersembunyi di desa-desa. Kami percaya bahwa setiap desa memiliki cerita unik dan pesona yang layak untuk dijelajahi.
              </p>
              <p>
                Dimulai pada tahun 2024, kami bertekad untuk menjembatani wisatawan dengan destinasi wisata desa yang autentik. Melalui platform digital yang mudah digunakan, kami membantu wisatawan menemukan pengalaman tak terlupakan sambil mendukung ekonomi lokal.
              </p>
              <p>
                Dengan bantuan teknologi AI dan kolaborasi dengan komunitas lokal, kami terus berinovasi untuk memberikan pengalaman wisata yang lebih baik, berkelanjutan, dan bermakna bagi semua pihak.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&auto=format&fit=crop"
              alt="Desa Indonesia"
              className="rounded-lg shadow-xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-[#2d5f3f] text-white p-6 rounded-lg shadow-xl max-w-xs">
              <p className="text-sm font-medium">
                "Menjelajahi Indonesia, Satu Desa pada Satu Waktu"
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-[#2d5f3f] to-[#1a3a28] text-white p-8 rounded-lg shadow-lg">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold mb-4">Misi Kami</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Mempromosikan destinasi wisata desa yang berkelanjutan</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Memberdayakan ekonomi lokal melalui pariwisata</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Melestarikan budaya dan tradisi Indonesia</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✓</span>
                  <span>Memberikan pengalaman wisata yang autentik dan berkesan</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-[#4a7c59] to-[#2d5f3f] text-white p-8 rounded-lg shadow-lg">
              <div className="text-4xl mb-4">🌟</div>
              <h3 className="text-2xl font-bold mb-4">Visi Kami</h3>
              <p className="text-lg leading-relaxed">
                Menjadi platform pariwisata desa terdepan di Indonesia yang menghubungkan jutaan wisatawan dengan keindahan dan kearifan lokal, sambil menciptakan dampak positif bagi komunitas dan lingkungan.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Nilai-Nilai Kami</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Prinsip yang memandu setiap langkah kami dalam mengembangkan pariwisata desa Indonesia
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-xl transition">
              <div className="text-5xl mb-4">{value.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Tim Kami</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Orang-orang passionate yang bekerja keras untuk mewujudkan visi DesaKita
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 shadow-lg"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-[#2d5f3f] font-medium mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-[#2d5f3f] to-[#1a3a28] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Siap Menjelajahi Indonesia Bersama Kami?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Bergabunglah dengan ribuan wisatawan yang telah menemukan pengalaman tak terlupakan di desa-desa Indonesia
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/wisata"
              className="bg-white text-[#2d5f3f] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block"
            >
              Jelajahi Destinasi
            </a>
            <a
              href="/register"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#2d5f3f] transition inline-block"
            >
              Daftar Sekarang
            </a>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl mb-3">📧</div>
              <h3 className="font-bold text-gray-900 mb-2">Email</h3>
              <p className="text-gray-600">info@desakita.com</p>
              <p className="text-gray-600">support@desakita.com</p>
            </div>
            <div>
              <div className="text-4xl mb-3">📱</div>
              <h3 className="font-bold text-gray-900 mb-2">Telepon</h3>
              <p className="text-gray-600">+62 812-3456-7890</p>
              <p className="text-gray-600">+62 821-9876-5432</p>
            </div>
            <div>
              <div className="text-4xl mb-3">📍</div>
              <h3 className="font-bold text-gray-900 mb-2">Alamat</h3>
              <p className="text-gray-600">Jl. Wisata Nusantara No. 123</p>
              <p className="text-gray-600">Bandar Lampung, Indonesia</p>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-200">
            <div className="flex justify-center space-x-6">
              <a href="#" className="text-gray-400 hover:text-[#2d5f3f] transition">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-[#2d5f3f] transition">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-[#2d5f3f] transition">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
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
