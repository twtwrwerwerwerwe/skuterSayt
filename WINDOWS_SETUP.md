# 🪟 Windows'da MotoUZ ishga tushirish

## 1-USUL: Docker Desktop (ENG OSON ✅)

### Qadam 1 — Docker Desktop o'rnatish
1. https://www.docker.com/products/docker-desktop/ dan yuklab o'rnating
2. O'rnatgach kompyuterni restart qiling
3. Docker Desktop ni oching va "Start" tugmasini bosing

### Qadam 2 — Loyihani ishga tushirish
```cmd
cd moto-uz

:: .env fayl yaratish (Windows CMD)
copy backend\.env.example backend\.env

:: Docker bilan hammasini bir vaqtda ishga tushirish
docker-compose up -d

:: 1-2 daqiqa kuting, keyin:
:: Frontend: http://localhost:3000
:: Backend:  http://localhost:5000/api/health
```

### Qadam 3 — Admin panel
- URL: http://localhost:3000/admin/login
- Email: admin@moto-uz.com
- Parol: admin123

---

## 2-USUL: PostgreSQL qo'lda o'rnatish

### Qadam 1 — PostgreSQL o'rnatish
1. https://www.postgresql.org/download/windows/ ga o'ting
2. "Download the installer" bosing (PostgreSQL 16)
3. O'rnating:
   - Port: **5432** (default)
   - Password: **motouz_password** (yoki xohlaganingiz)
   - Locale: default

### Qadam 2 — Ma'lumotlar bazasini yaratish
PostgreSQL o'rnatilgach, **pgAdmin** yoki **psql** orqali:

**pgAdmin orqali:**
1. pgAdmin oching
2. Servers → PostgreSQL → Databases → "New Database"
3. Database nomi: **moto_uz**
4. Save

**Yoki psql orqali (CMD):**
```cmd
"C:\Program Files\PostgreSQL\16\bin\psql" -U postgres
```
```sql
CREATE USER motouz WITH PASSWORD 'motouz_password';
CREATE DATABASE moto_uz OWNER motouz;
\q
```

### Qadam 3 — .env faylni sozlash
`backend\.env` faylini Notepad bilan oching va to'g'rilang:
```
DATABASE_URL="postgresql://postgres:SIZNING_PAROLINGIZ@localhost:5432/moto_uz"
JWT_SECRET="motouz-super-secret-key-2024"
JWT_EXPIRES_IN="7d"
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### Qadam 4 — Backend ishga tushirish
```cmd
cd backend
npm run db:push
npm run db:seed
npm run dev
```

### Qadam 5 — Frontend (yangi CMD oynasida)
```cmd
cd frontend
npm run dev
```

### Qadam 6 — Brauzerda oching
- Frontend: http://localhost:5173
- Admin: http://localhost:5173/admin/login

---

## 3-USUL: Neon.tech (Bepul cloud PostgreSQL) ⚡

PostgreSQL o'rnatmasdan, bepul cloud DB ishlatish:

1. https://neon.tech ga o'ting
2. Ro'yxatdan o'ting (bepul)
3. "New Project" → Project nomi: moto-uz
4. Connection string nusxalang (postgresql://...)
5. `backend\.env` da `DATABASE_URL` ni shu connection string bilan almashtiring
6. Keyin ishga tushirish:
```cmd
cd backend
npm run db:push
npm run db:seed
npm run dev
```

---

## ❓ Ko'p uchraydigan muammolar

### "cp is not recognized" xatosi
Windows CMD `cp` buyrug'ini tanimaydi. Uning o'rniga:
```cmd
copy backend\.env.example backend\.env
```

### Port 5432 ga ulanib bo'lmayapti
- PostgreSQL ishga tushmagan bo'lishi mumkin
- Windows Services → PostgreSQL service ni "Start" qiling

### "nodemon is not recognized"
```cmd
npm install -g nodemon
```

### Port 5000 band
`backend\.env` da `PORT=5001` ga o'zgartiring
