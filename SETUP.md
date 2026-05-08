# Setup DesaKita

## Langkah-langkah Setup

### 1. Install Dependencies

Pastikan Node.js sudah terinstall (versi 16 atau lebih baru), kemudian jalankan:

```bash
npm install
```

### 2. Setup Supabase

#### A. Buat Project Supabase

1. Buka [https://supabase.com](https://supabase.com)
2. Klik "Start your project"
3. Login atau buat akun baru
4. Klik "New Project"
5. Isi:
   - Name: `desakita` (atau nama lain)
   - Database Password: (buat password yang kuat)
   - Region: pilih yang terdekat (Singapore untuk Indonesia)
6. Klik "Create new project" dan tunggu beberapa menit

#### B. Dapatkan API Credentials

1. Setelah project selesai dibuat, buka project Anda
2. Klik icon ⚙️ (Settings) di sidebar kiri
3. Klik "API" di menu Settings
4. Copy dua nilai berikut:
   - **Project URL** (contoh: `https://xxxxx.supabase.co`)
   - **anon public** key (key yang panjang)

#### C. Setup Environment Variables

1. File `.env` sudah dibuat dengan placeholder
2. Buka file `.env` di root folder
3. Ganti dengan credentials Supabase Anda:

```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**PENTING:** Jangan commit file `.env` ke Git!

### 3. Jalankan Development Server

```bash
npm run dev
```

Buka browser dan akses: `http://localhost:5173`

### 4. Test Aplikasi

1. Klik tombol "Daftar" di navbar
2. Isi form registrasi dengan email dan password
3. Setelah berhasil, login dengan akun yang baru dibuat
4. Anda akan diarahkan ke Dashboard

## Troubleshooting

### Layar Putih / Blank

**Penyebab:** File `.env` belum diisi dengan credentials Supabase yang benar

**Solusi:**
1. Pastikan file `.env` ada di root folder
2. Pastikan `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` sudah diisi
3. Restart development server (Ctrl+C lalu `npm run dev` lagi)
4. Buka browser console (F12) untuk melihat error

### Error: "Missing Supabase environment variables"

**Solusi:**
1. Cek file `.env` sudah ada dan terisi dengan benar
2. Pastikan nama variabel dimulai dengan `VITE_` (ini requirement Vite)
3. Restart development server

### Error saat npm install

**Solusi untuk Windows:**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Kemudian jalankan `npm install` lagi.

### Port 5173 sudah digunakan

**Solusi:**
```bash
npm run dev -- --port 3000
```

## Struktur Database (Opsional)

Untuk menambahkan tabel custom, buka Supabase Dashboard > SQL Editor dan jalankan:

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

-- Enable Row Level Security
ALTER TABLE destinations ENABLE ROW LEVEL SECURITY;

-- Policy untuk membaca destinasi (public)
CREATE POLICY "Anyone can view destinations" ON destinations
  FOR SELECT USING (true);
```

## Bantuan Lebih Lanjut

Jika masih ada masalah:
1. Cek console browser (F12 > Console tab)
2. Cek terminal untuk error messages
3. Pastikan semua dependencies terinstall dengan benar
4. Pastikan Supabase project sudah aktif (tidak paused)
