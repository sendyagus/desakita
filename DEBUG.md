# Debug: Layar Putih / Blank Screen

## Checklist Debugging

### 1. ✅ Cek File .env

Pastikan file `.env` ada di root folder dan berisi:

```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**PENTING:** 
- Ganti `xxxxx` dengan project ID Supabase Anda
- Ganti key dengan anon key dari Supabase Anda
- Jangan ada spasi sebelum atau sesudah `=`

### 2. 🔍 Cek Browser Console

1. Buka browser (Chrome/Edge/Firefox)
2. Tekan `F12` atau klik kanan > Inspect
3. Klik tab "Console"
4. Lihat apakah ada error merah

**Error yang mungkin muncul:**

#### Error: "Failed to fetch dynamically imported module"
**Solusi:** 
- Hapus folder `node_modules` dan `package-lock.json`
- Jalankan `npm install` lagi
- Restart dev server

#### Error: "Cannot read properties of undefined"
**Solusi:**
- Pastikan file `.env` sudah diisi dengan benar
- Restart dev server (Ctrl+C lalu jalankan lagi)

#### Warning: "Supabase credentials belum diisi"
**Solusi:**
- Isi file `.env` dengan credentials Supabase yang benar
- Restart dev server

### 3. 🔄 Restart Development Server

Jika sudah mengubah file `.env`:

1. Tekan `Ctrl+C` di terminal untuk stop server
2. Jalankan lagi:
   ```bash
   npm run dev
   ```
   
   Atau jika npm tidak bisa dijalankan:
   ```bash
   dev.bat
   ```

### 4. 📦 Cek Dependencies

Pastikan semua dependencies terinstall:

```bash
npm install
```

Jika ada error, coba hapus dan install ulang:

```bash
rmdir /s /q node_modules
del package-lock.json
npm install
```

### 5. 🌐 Cek Network Tab

1. Buka browser console (F12)
2. Klik tab "Network"
3. Refresh halaman (F5)
4. Lihat apakah ada file yang gagal dimuat (warna merah)

### 6. 🔧 Cek Supabase Project

1. Buka [https://supabase.com](https://supabase.com)
2. Login dan buka project Anda
3. Pastikan project status "Active" (bukan "Paused")
4. Jika paused, klik "Restore" atau "Resume"

### 7. 🧪 Test Sederhana

Buat file test sederhana untuk memastikan React berjalan:

Edit `src/App.tsx` sementara, ganti semua isinya dengan:

```tsx
function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Test - DesaKita</h1>
      <p>Jika Anda melihat ini, React sudah berjalan!</p>
    </div>
  )
}

export default App
```

Jika muncul teks "Test - DesaKita", berarti masalahnya di:
- Supabase configuration
- AuthContext
- Routing

Kembalikan file `App.tsx` ke versi asli setelah test.

## Solusi Berdasarkan Error

### Layar Putih + Console Kosong (Tidak Ada Error)

**Kemungkinan:**
1. File `.env` belum diisi
2. Development server belum jalan
3. Browser cache

**Solusi:**
1. Isi file `.env`
2. Restart dev server
3. Hard refresh browser: `Ctrl+Shift+R` atau `Ctrl+F5`
4. Coba buka di incognito/private mode

### Layar Putih + Error di Console

**Lihat error message di console dan ikuti solusi di atas**

### Layar Loading Terus (Spinner)

**Kemungkinan:** Supabase credentials salah atau project paused

**Solusi:**
1. Cek credentials di `.env` sudah benar
2. Cek Supabase project status
3. Test koneksi ke Supabase

## Cara Menjalankan (Untuk Windows)

### Opsi 1: Menggunakan npm (Jika PowerShell sudah diaktifkan)

```bash
npm run dev
```

### Opsi 2: Menggunakan batch file

```bash
dev.bat
```

### Opsi 3: Langsung dengan node

```bash
node_modules\.bin\vite
```

## Masih Bermasalah?

Kirim screenshot dari:
1. Browser console (F12 > Console tab)
2. Terminal output
3. Isi file `.env` (sensor key-nya)

Dan saya akan bantu debug lebih lanjut!
