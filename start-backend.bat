@echo off
echo.
echo ===================================
echo    MotoUZ Backend ishga tushish
echo ===================================
echo.

cd backend

echo [1/4] Eski Prisma o'chirish va to'g'ri versiya o'rnatish...
call npm install --save-dev prisma@5.22.0 --save @prisma/client@5.22.0

echo.
echo [2/4] Prisma client generate...
call node_modules\.bin\prisma generate

echo.
echo [3/4] Ma'lumotlar bazasi jadvallari yaratilmoqda...
call node_modules\.bin\prisma db push
if %errorlevel% neq 0 (
    echo.
    echo [XATO] Ulanishda muammo! .env faylini tekshiring.
    pause
    exit /b 1
)
echo [OK] Jadvallar yaratildi!

echo.
echo [4/4] Boshlang'ich ma'lumotlar yuklanmoqda...
call node src/utils/seed.js

echo.
echo ===================================
echo Server ishga tushmoqda...
echo URL: http://localhost:5000
echo ===================================
echo.
call npm run dev
