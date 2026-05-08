# DesaKita - Website Destinasi Wisata

Website destinasi wisata desa dengan fitur autentikasi menggunakan Supabase, React, TypeScript, dan Tailwind CSS.

## Fitur

- 🏠 Halaman beranda dengan daftar destinasi wisata
- 🔐 Sistem login dan register
- 👤 Dashboard pengguna
- 🎨 UI modern dengan Tailwind CSS
- 🔒 Autentikasi dengan Supabase
- 📱 Responsive design

## Teknologi

- **React 18** - Library UI
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Supabase** - Backend & Authentication
- **React Router** - Routing

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Supabase

1. Buat akun di [Supabase](https://supabase.com)
2. Buat project baru
3. Dapatkan URL dan Anon Key dari Settings > API
4. Copy file `.env.example` menjadi `.env`:

```bash
cp .env.example .env
```

5. Isi file `.env` dengan credentials Supabase Anda:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Setup Database (Opsional)

Supabase sudah otomatis membuat tabel `auth.users` untuk autentikasi. Jika ingin menambahkan tabel custom untuk destinasi wisata, jalankan SQL berikut di Supabase SQL Editor:

```sql
-- Tabel untuk destinasi wisata
CREATE TABLE destinations (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  location TEXT,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Tabel untuk review pengguna
CREATE TABLE reviews (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  destination_id UUID REFERENCES destinations(id) ON DELETE CASCADE,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  visit_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Enable Row Level Security
ALTER TABLE destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Policy untuk membaca destinasi (public)
CREATE POLICY "Anyone can view destinations" ON destinations
  FOR SELECT USING (true);

-- Policy untuk membaca review (public)
CREATE POLICY "Anyone can view reviews" ON reviews
  FOR SELECT USING (true);

-- Policy untuk membuat review (authenticated users)
CREATE POLICY "Authenticated users can create reviews" ON reviews
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Policy untuk update review (owner only)
CREATE POLICY "Users can update their own reviews" ON reviews
  FOR UPDATE USING (auth.uid() = user_id);

-- Policy untuk delete review (owner only)
CREATE POLICY "Users can delete their own reviews" ON reviews
  FOR DELETE USING (auth.uid() = user_id);
```

### 4. Jalankan Development Server

**Untuk Windows (jika npm tidak bisa dijalankan):**
```bash
dev.bat
```

**Atau menggunakan npm:**
```bash
npm run dev
```

Buka browser dan akses `http://localhost:5173`

**⚠️ PENTING:** Jika layar putih/kosong, baca file `DEBUG.md` untuk troubleshooting!

## Struktur Folder

```
desakita/
├── src/
│   ├── components/      # Komponen reusable
│   │   └── Navbar.tsx
│   ├── contexts/        # React Context (Auth)
│   │   └── AuthContext.tsx
│   ├── lib/            # Utilities & configs
│   │   └── supabase.ts
│   ├── pages/          # Halaman aplikasi
│   │   ├── Home.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   └── Dashboard.tsx
│   ├── App.tsx         # Root component
│   ├── main.tsx        # Entry point
│   └── index.css       # Global styles
├── public/             # Static assets
├── .env.example        # Template environment variables
├── index.html          # HTML template
├── package.json        # Dependencies
├── tailwind.config.js  # Tailwind configuration
├── tsconfig.json       # TypeScript configuration
└── vite.config.ts      # Vite configuration
```

## Cara Menggunakan

### Register

1. Klik tombol "Daftar" di navbar
2. Isi form dengan nama lengkap, email, dan password
3. Klik "Daftar"
4. Anda akan diarahkan ke halaman login

### Login

1. Klik tombol "Masuk" di navbar
2. Masukkan email dan password
3. Klik "Masuk"
4. Anda akan diarahkan ke dashboard

### Dashboard

Setelah login, Anda dapat:
- Melihat statistik kunjungan
- Melihat riwayat kunjungan
- Mengakses fitur-fitur pengguna

## Build untuk Production

```bash
npm run build
```

File hasil build akan ada di folder `dist/`

## Deploy

Anda bisa deploy ke:
- **Vercel**: `vercel --prod`
- **Netlify**: Drag & drop folder `dist`
- **GitHub Pages**: Setup GitHub Actions

## Troubleshooting

### Error: Missing Supabase environment variables

Pastikan file `.env` sudah dibuat dan berisi URL dan Anon Key yang benar dari Supabase.

### Error saat npm install

Jika menggunakan Windows dan ada error PowerShell execution policy, jalankan:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## Lisensi

MIT

## Kontribusi

Pull requests are welcome! Untuk perubahan besar, silakan buka issue terlebih dahulu.
