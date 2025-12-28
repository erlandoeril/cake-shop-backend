
# Cake Shop Backend

Aplikasi backend untuk Cake Shop Full Stack Project menggunakan Node.js, Express.js, PostgreSQL, dan Sequelize.

---

## 1. Struktur Folder

cake-shop-backend
├── node_modules
├── src
│   ├── config
│   │   └── database.js
│   ├── controllers
│   │   ├── authController.js
│   │   ├── cakeController.js
│   │   ├── categoryController.js
│   │   └── customerController.js
│   ├── middlewares
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models
│   │   ├── Cake.js
│   │   ├── Category.js
│   │   ├── Customer.js
│   │   ├── User.js
│   │   └── index.js
│   ├── routes
│   │   ├── authRoutes.js
│   │   ├── cakeRoutes.js
│   │   ├── categoryRoutes.js
│   │   └── customerRoutes.js
│   ├── seeders
│   │   ├── cakeSeeder.js
│   │   ├── categorySeeder.js
│   │   ├── customerSeeder.js
│   │   └── userSeeder.js
│   └── app.js
├── .env
├── .gitignore
├── package.json
└── package-lock.json

---

## 2. Instalasi & Setup

1. Clone repository:
   git clone <URL_REPO_BACKEND>
   cd cake-shop-backend

2. Install dependencies:
   npm install

3. Buat database PostgreSQL:
   - Nama database: cake_shop_db (sesuaikan di .env)
   - Username & password sesuai .env

4. Buat file .env:
   PORT=3000
   DB_NAME=cake_shop_db
   DB_USER=postgres
   DB_PASSWORD=admin
   DB_HOST=localhost
   JWT_SECRET=mysecretkey

---

## 3. Menjalankan Server

- Mode development (dengan nodemon):
  npm run dev

- Mode production:
  npm start

Server akan berjalan di http://localhost:3000.

---

## 4. API Endpoints

### Auth
- POST /auth/register → Register user
- POST /auth/login → Login user

### Cakes
- GET /cakes → List semua cake
- GET /cakes/:id → Detail cake
- POST /cakes → Tambah cake (butuh login)
- PUT /cakes/:id → Update cake (butuh login)
- DELETE /cakes/:id → Hapus cake (butuh login)

### Categories
- GET /categories → List semua kategori
- POST /categories → Tambah kategori (butuh login)
- PUT /categories/:id → Update kategori (butuh login)
- DELETE /categories/:id → Hapus kategori (butuh login)

### Customers
- GET /customers → List semua customer
- POST /customers → Tambah customer (butuh login)
- PUT /customers/:id → Update customer (butuh login)
- DELETE /customers/:id → Hapus customer (butuh login)

---

## 5. Seeders
Seeder digunakan untuk menambahkan data awal:

- User: userSeeder.js → buat admin
- Category: categorySeeder.js → kategori kue
- Cake: cakeSeeder.js → data cake
- Customer: customerSeeder.js → data customer

---

## 6. Catatan
- Gunakan JWT token di Authorization header untuk endpoint yang membutuhkan login:
  Authorization: Bearer <token>
- Error handling sudah disediakan oleh errorMiddleware.
- Pastikan .env tidak di-push ke repository publik.
