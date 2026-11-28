# DevOps, Containerization & CI/CD Guidelines

Dokumen ini mendefinisikan strategi deployment, kontainerisasi Docker, seeding data awal, dan otomatisasi integrasi (*Continuous Integration*).

---

## 1. Menjalankan Database PostgreSQL Lokal dengan Docker

Untuk pengembangan di laptop tanpa perlu menginstal PostgreSQL manual di OS host:

```bash
# Menyalakan database PostgreSQL di latar belakang
docker compose up -d postgres

# Memeriksa status kontainer
docker compose ps

# Mematikan kontainer database
docker compose down
```

Koneksi database otomatis tersedia di port `5432`:
`DATABASE_URL="postgresql://postgres:password@localhost:5432/system_db?schema=public"`

---

## 2. Kontainerisasi Produksi (`Dockerfile`)

Aplikasi Next.js dikemas menggunakan teknik **Multi-Stage Build** berbasis `node:22-alpine`:
- **Stage 1 (deps)**: Instalasi dependensi dengan `npm ci` dan pembuatan Prisma Client.
- **Stage 2 (builder)**: Kompilasi aplikasi Next.js ke mode `standalone`.
- **Stage 3 (runner)**: Menjalankan aplikasi dengan user non-root (`nextjs:nodejs`) dengan konsumsi memori dan ukuran image minimal (~120MB).

Untuk membangun image Docker:
```bash
docker build -t web-system:latest .
```

---

## 3. Otomasi Pipeline CI/CD (GitHub Actions)

Alur kerja otomatis tersimpan di `.github/workflows/ci.yml`.

Setiap kali ada perubahan kode yang di-*push* atau di-*pull request* ke branch `main`/`master`, GitHub Actions akan otomatis:
1. Menyiapkan environment Node.js 22 dengan cache npm.
2. Menginstal seluruh dependensi (`npm ci`).
3. Meng-generate Prisma Client (`npx prisma generate`).
4. Menjalankan seluruh pengujian unit otomatis (`npm run test`).
5. Memverifikasi build produksi (`npm run build`).

Jika ada salah satu tahap yang gagal, GitHub akan menandai build dengan status gagal (❌) dan memberi peringatan.

---

## 4. Database Seeding (`prisma/seed.ts`)

Untuk mengisi database dengan akun administrator awal:
```bash
npm run db:seed
```
Seeder secara cerdas memeriksa apakah data akun awal sudah ada untuk mencegah duplikasi.
