@echo off
echo ========================================
echo   DesaKita - Development
echo ========================================
echo.
echo Terminal 1: Backend Laravel (MySQL)
echo   cd backend
echo   php artisan serve
echo.
echo Terminal 2: Frontend React
echo   npm run dev
echo.
echo Pastikan MySQL Laragon aktif dan database "desakita" sudah dibuat.
echo Jalankan migrasi: cd backend ^&^& php artisan migrate --seed
echo.
npm run dev
