# 🏍️ MotoUZ - Premium Mototsikl & Skuter E-Commerce Platform

O'zbekiston uchun to'liq funksional mototsikl va skuter onlayn do'koni.

## 🚀 Texnologiyalar

**Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Zustand, i18next, React Router  
**Backend:** Node.js, Express, PostgreSQL, Prisma ORM  
**Integratsiyalar:** Telegram Bot, JWT Auth, Multer (file upload)  
**Deploy:** Docker, Docker Compose, Nginx

---

## ⚡ Tezkor ishga tushirish (Docker)

```bash
# 1. Loyihani klonlash
cd moto-uz

# 2. .env fayl yaratish
cp backend/.env.example backend/.env
# backend/.env ni tahrirlang va TELEGRAM_BOT_TOKEN ni qo'shing

# 3. Docker bilan ishga tushirish
docker-compose up -d

# 4. Brauzerda ochish
# Frontend: http://localhost:3000
# Backend API: http://localhost:5000/api
```

---

## 🛠 Qo'lda ishga tushirish

### Talablar
- Node.js 18+
- PostgreSQL 14+
- npm yoki yarn

### Backend

```bash
cd backend

# Dependencylarni o'rnatish
npm install

# .env fayl yaratish
cp .env.example .env
# .env faylni tahrirlang:
# DATABASE_URL="postgresql://user:password@localhost:5432/moto_uz"
# JWT_SECRET="your-very-secret-key"
# TELEGRAM_BOT_TOKEN="your-bot-token"
# TELEGRAM_CHAT_ID="your-chat-id"

# Prisma client generate
npm run db:generate

# Ma'lumotlar bazasini yaratish
npm run db:push

# Seed (admin + namuna mahsulotlar)
npm run db:seed

# Serverni ishga tushirish
npm run dev
```

### Frontend

```bash
cd frontend

# Dependencylarni o'rnatish
npm install

# Dev serverni ishga tushirish
npm run dev

# Production build
npm run build
```

---

## 🔑 Admin panel kirish

```
URL:      http://localhost:5173/admin/login
Email:    admin@moto-uz.com
Parol:    admin123
```

---

## 🤖 Telegram Bot sozlash

1. [@BotFather](https://t.me/BotFather) ga boring va `/newbot` yozing
2. Bot nomini va username ni kiriting
3. Token olasiz — `.env` ga `TELEGRAM_BOT_TOKEN` ga yozing
4. Bot bilan chat oching yoki guruhga qo'shing
5. Chat ID ni olish uchun: `https://api.telegram.org/bot<TOKEN>/getUpdates`
6. `.env` ga `TELEGRAM_CHAT_ID` ga yozing

---

## 📁 Loyiha tuzilishi

```
moto-uz/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma          # Database schema
│   ├── src/
│   │   ├── config/
│   │   │   └── prisma.js          # Prisma client
│   │   ├── middleware/
│   │   │   └── auth.js            # JWT auth middleware
│   │   ├── routes/
│   │   │   ├── auth.js            # Auth routes
│   │   │   ├── products.js        # Product CRUD
│   │   │   ├── orders.js          # Order management
│   │   │   ├── reviews.js         # Reviews
│   │   │   ├── admin.js           # Admin stats
│   │   │   └── upload.js          # File upload
│   │   ├── utils/
│   │   │   ├── telegram.js        # Telegram bot
│   │   │   └── seed.js            # Database seeder
│   │   └── index.js               # Express app
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/
│   │   │   │   └── AdminLayout.tsx
│   │   │   ├── home/
│   │   │   │   └── HeroSection.tsx
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.tsx
│   │   │   │   └── Footer.tsx
│   │   │   ├── product/
│   │   │   │   └── ProductCard.tsx
│   │   │   └── ui/
│   │   │       ├── CountdownTimer.tsx
│   │   │       ├── LoadingScreen.tsx
│   │   │       ├── Loaders.tsx
│   │   │       └── ProtectedRoute.tsx
│   │   ├── i18n/
│   │   │   ├── index.ts
│   │   │   └── locales/
│   │   │       ├── uz.json        # O'zbek
│   │   │       ├── ru.json        # Rus
│   │   │       └── en.json        # Ingliz
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   │   ├── AdminDashboard.tsx
│   │   │   │   ├── AdminProducts.tsx
│   │   │   │   ├── AdminProductForm.tsx
│   │   │   │   ├── AdminOrders.tsx
│   │   │   │   ├── AdminPromotions.tsx
│   │   │   │   ├── AdminInventory.tsx
│   │   │   │   └── AdminSettings.tsx
│   │   │   ├── HomePage.tsx
│   │   │   ├── ProductsPage.tsx
│   │   │   ├── ProductDetailPage.tsx
│   │   │   ├── CartPage.tsx
│   │   │   ├── ContactPage.tsx
│   │   │   ├── FavoritesPage.tsx
│   │   │   └── AdminLoginPage.tsx
│   │   ├── services/
│   │   │   └── api.ts             # Axios API client
│   │   ├── store/
│   │   │   └── index.ts           # Zustand stores
│   │   ├── types/
│   │   │   └── index.ts           # TypeScript types
│   │   ├── utils/
│   │   │   └── index.ts           # Helper functions
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
│
├── docker-compose.yml
└── README.md
```

---

## 🌐 API Endpoints

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Barcha mahsulotlar |
| GET | `/api/products/:id` | Bitta mahsulot |
| POST | `/api/products` | Mahsulot qo'shish (admin) |
| PUT | `/api/products/:id` | Tahrirlash (admin) |
| DELETE | `/api/products/:id` | O'chirish (admin) |
| PATCH | `/api/products/:id/inventory` | Inventar (+/-) |
| POST | `/api/products/:id/promotion` | Aksiya yaratish |
| DELETE | `/api/products/:id/promotion` | Aksiyani o'chirish |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders` | Buyurtma berish |
| GET | `/api/orders` | Barcha buyurtmalar (admin) |
| PUT | `/api/orders/:id/status` | Status o'zgartirish |

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Kirish |
| GET | `/api/auth/me` | Joriy foydalanuvchi |
| PUT | `/api/auth/password` | Parol o'zgartirish |

---

## 🎨 Xususiyatlar

- ✅ **Ko'p tilli** — O'zbek (default), Rus, Ingliz
- ✅ **Dark/Light mode** — Silliq o'tish animatsiyasi
- ✅ **Animated loading screen** — Mototsikl animatsiyasi
- ✅ **Hero slider** — Avtoplay, parallax effektlar
- ✅ **Product cards** — Hover animatsiyalari, aksiya badge'lari
- ✅ **Countdown timer** — 24 soat qolganida aksiya hisoblagich
- ✅ **Shopping cart** — Zustand persist, multi-select
- ✅ **Checkout** — Animated modal, Telegram bot notification
- ✅ **Admin panel** — Dashboard, CRUD, inventar, aksiyalar
- ✅ **JWT auth** — Protected routes, password hashing
- ✅ **Responsive** — Mobile first dizayn
- ✅ **SEO** — Meta teglar, semantic HTML
- ✅ **File upload** — Rasm yuklash, URL qo'shish
- ✅ **Docker** — Production-ready deploy

---

## 🚀 Production deploy

```bash
# Environment variables sozlash
export TELEGRAM_BOT_TOKEN="your-token"
export TELEGRAM_CHAT_ID="your-chat-id"

# Build va ishga tushirish
docker-compose up -d --build

# Log ko'rish
docker-compose logs -f backend

# To'xtatish
docker-compose down
```

---

## 📞 Muammo bo'lsa

1. PostgreSQL ishlayaptimi tekshiring: `docker-compose ps`
2. Backend loglarini ko'ring: `docker-compose logs backend`
3. `.env` fayldagi `DATABASE_URL` to'g'riligini tekshiring
