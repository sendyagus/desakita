# DesaKita

Website destinasi wisata desa dengan **React + TypeScript + Tailwind** (frontend) dan **Laravel + MySQL** (backend).

## Stack

| Layer | Teknologi |
|-------|-----------|
| Frontend | React 18, Vite, TypeScript, Tailwind CSS |
| Backend | Laravel 12, Sanctum (API token) |
| Database | **MySQL** |
| AI Chat | Gemini API (via backend Laravel) |

## Persyaratan

- Node.js 18+
- PHP 8.2+
- Composer
- MySQL (Laragon / XAMPP)

## Setup cepat (Laragon)

### 1. Database MySQL

Buat database (jika belum ada):

```sql
CREATE DATABASE desakita CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Backend Laravel

```bash
cd backend
copy .env.example .env
php artisan key:generate
```

Edit `backend/.env` — sesuaikan `DB_*` dan isi `GEMINI_API_KEY`:

```env
DB_DATABASE=desakita
DB_USERNAME=root
DB_PASSWORD=

GEMINI_API_KEY=your_key_here
```

Migrasi + data contoh wisata:

```bash
php artisan migrate:fresh --seed
php artisan serve
```

API tersedia di: `http://localhost:8000/api`

### 3. Frontend React

```bash
# dari folder root proyek
npm install
npm run dev
```

Buka: `http://localhost:5173`

Vite mem-proxy `/api` ke Laravel (`vite.config.ts`).

## Endpoint API

| Method | URL | Keterangan |
|--------|-----|------------|
| POST | `/api/auth/register` | Daftar akun |
| POST | `/api/auth/login` | Login → token |
| POST | `/api/auth/logout` | Logout (Bearer token) |
| GET | `/api/auth/me` | Profil user |
| GET | `/api/destinations` | Daftar wisata |
| GET | `/api/destinations/{id}` | Detail wisata |
| POST | `/api/chat` | Chat AI (Gemini) |

## Struktur folder

```
desakita/
├── backend/          # Laravel API + MySQL
├── src/              # React frontend
├── dev.bat           # Jalankan frontend
└── backend-serve.bat # Jalankan Laravel
```

## Troubleshooting

**Wisata tidak muncul** — Pastikan `php artisan serve` berjalan dan migrasi sudah dijalankan.

**Chat AI error** — Cek `GEMINI_API_KEY` di `backend/.env`.

**Login gagal** — Pastikan request ke `/api` (bukan langsung ke port 5173 tanpa proxy saat development).
