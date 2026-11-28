# Database & Prisma Schema Guidelines

Dokumen ini mendefinisikan standar perancangan basis data PostgreSQL menggunakan Prisma ORM.

---

## 1. Aturan Penamaan & Konvensi Skema Prisma

1. **Nama Model / Tabel**:
   - Ditulis dalam format `PascalCase` tunggal (*singular*):
     - Benar: `model User`, `model Account`, `model AuditLog`
     - Salah: `model users`, `model audit_logs`
   - Gunakan atribut `@@map("nama_tabel_jamak")` untuk memetakan nama fisik di PostgreSQL:
     ```prisma
     model User {
       id String @id @default(uuid())
       // fields...

       @@map("users")
     }
     ```

2. **Nama Kolom / Field**:
   - Di level kode TypeScript/Prisma: gunakan `camelCase`.
   - Di level fisik database PostgreSQL: petakan ke `snake_case` menggunakan `@map`:
     ```prisma
     emailAddress String   @map("email_address")
     isActive     Boolean  @default(true) @map("is_active")
     createdAt    DateTime @default(now()) @map("created_at")
     ```

3. **Primary Key (ID)**:
   - Gunakan `UUID v4` (`String @id @default(uuid())`) atau `CUID2` untuk data entitas utama agar ID unik, aman, dan tidak berurutan secara publik.

---

## 2. Fondasi Skema Dasar (Contoh Standar Teknis)

Berikut adalah contoh konvensi penulisan model fondasi otentikasi & audit:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

// Model Dasar Pengguna
model User {
  id           String    @id @default(uuid())
  email        String    @unique
  passwordHash String    @map("password_hash")
  isActive     Boolean   @default(true) @map("is_active")
  createdAt    DateTime  @default(now()) @map("created_at")
  updatedAt    DateTime  @updatedAt @map("updated_at")

  auditLogs    AuditLog[]

  @@map("users")
}

// Log Audit Aktivitas Sistem
model AuditLog {
  id        String   @id @default(uuid())
  userId    String?  @map("user_id")
  user      User?    @relation(fields: [userId], references: [id], onDelete: SetNull)
  action    String
  details   String?
  createdAt DateTime @default(now()) @map("created_at")

  @@index([userId])
  @@index([createdAt])
  @@map("audit_logs")
}
```

---

## 3. Strategi Indexing & Performa

1. **Index pada Kolom Pencarian**:
   - Kolom yang sering dijadikan parameter pencarian (`email`, `identifier`, `token`) wajib memiliki indeks unik (`@unique`) atau indeks biasa (`@@index`).
2. **Index Tanggal & Relasi Foreign Key**:
   - Setiap kolom *foreign key* dan *timestamp* kueri berkala wajib diindeks agar performa kueri tetap cepat seiring membesarnya data.

---

## 4. Kebijakan Integritas Data & Audit

- **Audit Timestamps**: Setiap tabel master wajib memiliki kolom `createdAt DateTime @default(now())` dan `updatedAt DateTime @updatedAt`.
- **Soft Deletes (Opsional)**: Untuk data transaksi penting, utamakan status (*lifecycle status*) dibanding penghapusan permanen (*hard delete*) demi rekam jejak audit yang valid.
