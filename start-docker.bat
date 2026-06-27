@echo off
chcp 65001 >nul
echo.
echo  ╔══════════════════════════════════════╗
echo  ║   MotoUZ - Docker bilan ishga tush  ║
echo  ╚══════════════════════════════════════╝
echo.
echo  Docker Desktop ishga tushgan bo'lishi kerak!
echo.

:: Docker tekshirish
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo  [XATO] Docker Desktop ishlamayapti!
    echo  Docker Desktop ni oching va qayta urinib ko'ring.
    pause
    exit /b 1
)

echo  [OK] Docker topildi
echo.
echo  Konteynerlar ishga tushmoqda (1-2 daqiqa)...
docker-compose up -d --build

if %errorlevel% equ 0 (
    echo.
    echo  ════════════════════════════════════════
    echo  [OK] MotoUZ muvaffaqiyatli ishga tushdi!
    echo  ════════════════════════════════════════
    echo.
    echo  Sayt:   http://localhost:3000
    echo  Admin:  http://localhost:3000/admin/login
    echo  Login:  admin@moto-uz.com  /  admin123
    echo  API:    http://localhost:5000/api/health
    echo.
    echo  To'xtatish uchun: docker-compose down
    echo.
    start http://localhost:3000
) else (
    echo.
    echo  [XATO] Ishga tushirishda muammo yuz berdi
    echo  Loglarni ko'rish: docker-compose logs
)

pause
