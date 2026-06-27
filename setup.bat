@echo off
chcp 65001 >nul
echo.
echo  ╔══════════════════════════════════════╗
echo  ║     MotoUZ - Ishga tushirish        ║
echo  ╚══════════════════════════════════════╝
echo.

:: .env fayl yaratish
if not exist "backend\.env" (
    copy "backend\.env.example" "backend\.env" >nul
    echo [OK] .env fayl yaratildi
    echo.
    echo  MUHIM: backend\.env faylini oching va
    echo  DATABASE_URL ni to'g'ri ma'lumotlar bilan to'ldiring!
    echo.
    echo  Notepad bilan ochish uchun:
    echo  notepad backend\.env
    echo.
    pause
)

:: Backend dependency
echo [1/4] Backend npm install...
cd backend
call npm install --silent
echo [OK] Backend tayyor

:: Frontend dependency
echo [2/4] Frontend npm install...
cd ..\frontend
call npm install --silent
echo [OK] Frontend tayyor

cd ..
echo.
echo  ════════════════════════════════════════
echo  Keyingi qadamlar:
echo  ════════════════════════════════════════
echo.
echo  1. backend\.env faylida DATABASE_URL ni sozlang
echo  2. start-backend.bat ni ishga tushiring
echo  3. start-frontend.bat ni ishga tushiring
echo.
echo  Batafsil: WINDOWS_SETUP.md ni o'qing
echo.
pause
