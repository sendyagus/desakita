# 🚀 Quick Start - DesaKita

## Langkah Cepat (5 Menit)

### 1️⃣ Install Dependencies

```bash
npm install
```

Tunggu sampai selesai (bisa 2-3 menit).

### 2️⃣ Setup Supabase

1. **Buka:** [https://supabase.com](https://supabase.com)
2. **Login/Register** (bisa pakai GitHub)
3. **Klik:** "New Project"
4. **Isi:**
   - Name: `desakita`
   - Password: (buat password database)
   - Region: `Southeast Asia (Singapore)`
5. **Klik:** "Create new project"
6. **Tunggu** 2-3 menit sampai project siap

### 3️⃣ Copy Credentials

Setelah project siap:

1. **Klik** icon ⚙️ (Settings) di sidebar kiri
2. **Klik** "API"
3. **Copy** dua nilai ini:
   - `Project URL` → contoh: `https://abcdefgh.supabase.co`
   - `anon public` key → key yang panjang (klik icon copy)

### 4️⃣ Isi File .env

1. **Buka** file `.env` di root folder project
2. **Ganti** dengan credentials Anda:

```env
VITE_SUPABASE_URL=https://abcdefgh.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoIiwicm9sZSI6ImFub24iLCJpYXQiOjE2ODk1NzYwMDAsImV4cCI6MjAwNTE1MjAwMH0.xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

**⚠️ PENTING:** Ganti dengan URL dan key Anda sendiri!

### 5️⃣ Jalankan Server

**Windows:**
```bash
dev.bat
```

**Mac/Linux atau jika npm sudah bisa:**
```bash
npm run dev
```

### 6️⃣ Buka Browser

Buka: **http://localhost:5173**

Anda akan melihat halaman DesaKita! 🎉

---

## ❌ Layar Putih/Kosong?

### Cek 3 Hal Ini:

1. **File .env sudah diisi?**
   - Buka file `.env`
   - Pastikan URL dan key sudah diganti dengan milik Anda
   - Jangan ada spasi di awal/akhir

2. **Dev server sudah jalan?**
   - Lihat terminal, ada tulisan "Local: http://localhost:5173"?
   - Jika tidak, jalankan `dev.bat` atau `npm run dev`

3. **Browser console ada error?**
   - Tekan `F12` di browser
   - Klik tab "Console"
   - Ada error merah? Screenshot dan cari solusinya di `DEBUG.md`

### Restart Server

Jika sudah ubah `.env`:

1. Tekan `Ctrl+C` di terminal
2. Jalankan `dev.bat` atau `npm run dev` lagi
3. Refresh browser dengan `Ctrl+Shift+R`

---

## ✅ Test Aplikasi

### Register Akun Baru

1. Klik tombol **"Daftar"** di navbar
2. Isi form:
   - Nama Lengkap: `John Doe`
   - Email: `test@example.com`
   - Password: `password123`
   - Konfirmasi Password: `password123`
3. Klik **"Daftar"**
4. Tunggu redirect ke halaman login

### Login

1. Masukkan email dan password yang tadi dibuat
2. Klik **"Masuk"**
3. Anda akan masuk ke **Dashboard**! 🎊

---

## 📚 Dokumentasi Lengkap

- **Setup Detail:** Baca `SETUP.md`
- **Troubleshooting:** Baca `DEBUG.md`
- **Fitur Lengkap:** Baca `README.md`

## 🆘 Butuh Bantuan?

Jika masih ada masalah:

1. Buka `DEBUG.md` untuk troubleshooting lengkap
2. Cek browser console (F12) untuk error
3. Screenshot error dan tanyakan ke saya

Selamat coding! 🚀
