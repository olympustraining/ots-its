# .agents - Master Knowledge Base & System Governance

Folder `.agents/` adalah sumber kebenaran tunggal (*Single Source of Truth*) mengenai arsitektur, aturan rekayasa, dokumentasi modul bisnis, dan operasional sistem Olympus Training System.

Seluruh berkas telah dikelompokkan secara terstruktur ke dalam 4 kategori utama:

---

## 🗂️ Peta Struktur Direktori (.agents)

```text
.agents/
├── README.md                      # Master Index & Panduan Navigasi
│
├── 🏛️ architecture/               # Blueprint & Fondasi Arsitektur Sistem
│   ├── ARCHITECTURE.md            # Desain arsitektur Next.js 15, Prisma, PostgreSQL
│   ├── DATABASE_GUIDELINES.md     # Standar skema Prisma, indexing, dan konvensi DB
│   └── SECURITY_RBAC.md           # Pola keamanan 3 lapis & otorisasi hak akses
│
├── 📏 rules/                      # Aturan, Standar & Konvensi Rekayasa
│   ├── CODE_STANDARDS.md          # Disiplin TypeScript strict, penamaan berkas & error handling
│   ├── DESIGN_SYSTEM.md           # Standar UI/UX, tema warna, shadcn/ui, responsivitas
│   └── TESTING_STRATEGY.md        # Standar piramida pengujian (Vitest & E2E)
│
├── 📦 modules/                    # Dokumentasi Modul Bisnis & Fitur
│   └── USER_AUTH_MODULE.md        # Kamus data User & MemberProfile, 3 Role, checklist medis
│
└── ⚙️ operations/                 # DevOps, Observabilitas & Pemeliharaan
    ├── DEVOPS_CI_CD.md            # Panduan Docker, docker-compose, seeding, GitHub Actions
    └── OBSERVABILITY_LOGGING.md   # Standar structured logging, error boundary, healthcheck
```

---

## 📚 Daftar Lengkap Dokumen Berdasarkan Kategori

### 1. Kategori: Arsitektur Sistem (`architecture/`)
Pedoman tingkat tinggi mengenai bagaimana sistem dirancang dan dihubungkan:
* **[ARCHITECTURE.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/architecture/ARCHITECTURE.md)**: Blueprint teknis Next.js 15 App Router, alur data Server Components vs Server Actions, dan struktur folder proyek.
* **[DATABASE_GUIDELINES.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/architecture/DATABASE_GUIDELINES.md)**: Konvensi penamaan tabel/kolom PostgreSQL via Prisma, indexing kueri, dan audit timestamps.
* **[SECURITY_RBAC.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/architecture/SECURITY_RBAC.md)**: Sistem pertahanan keamanan 3 lapis (*Middleware $\rightarrow$ Server Action Guards $\rightarrow$ Scoped Queries*).

---

### 2. Kategori: Aturan & Standar (*Rules*) (`rules/`)
Aturan baku yang wajib ditaati oleh setiap pengembang dan agen AI saat menulis kode:
* **[CODE_STANDARDS.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/rules/CODE_STANDARDS.md)**: Disiplin TypeScript bebas `any`, konvensi penamaan (`PascalCase`, `kebab-case`, `camelCase`), dan pola return type terstandar.
* **[DESIGN_SYSTEM.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/rules/DESIGN_SYSTEM.md)**: Pedoman estetika visual gelap/terang, palet warna, tipografi, dan responsivitas layar (Desktop, Tablet, Mobile).
* **[TESTING_STRATEGY.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/rules/TESTING_STRATEGY.md)**: Standar penulisan tes otomatis menggunakan Vitest, isolasi unit test, dan target coverage.

---

### 3. Kategori: Dokumentasi Modul Bisnis (`modules/`)
Dokumentasi detail mengenai alur bisnis, kamus data, dan fitur spesifik aplikasi:
* **[USER_AUTH_MODULE.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/modules/USER_AUTH_MODULE.md)**: Panduan resmi modul User & Autentikasi:
  - Pembagian 3 Role: `SUPERADMIN`, `COACH`, `MEMBER`.
  - Isolasi model: Akun staf bersih vs `MemberProfile` (kontak darurat, data fisik, riwayat medis).
  - Checklist riwayat kesehatan ber-kategori (*Kardiovaskular, Muskuloskeletal, Metabolik*).
  - Kamus data lengkap tabel `users` dan `member_profiles`.

---

### 4. Kategori: Operasional & DevOps (`operations/`)
Panduan infrastruktur, penerapan server, dan pemantauan sistem produksi:
* **[DEVOPS_CI_CD.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/operations/DEVOPS_CI_CD.md)**: Panduan menjalankan database lokal via Docker (`docker compose up -d postgres`), database seeding (`npm run db:seed`), dan alur otomatisasi GitHub Actions.
* **[OBSERVABILITY_LOGGING.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/operations/OBSERVABILITY_LOGGING.md)**: Standar penggunaan `logger` terstruktur (`src/lib/logger.ts`), penanganan error global (`error.tsx`), dan pemantauan endpoint `/api/health`.
