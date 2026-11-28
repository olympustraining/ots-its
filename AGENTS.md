# Web System - Agent & Developer Entry Point

Selamat datang di repositori **Web System**. 

Repositori ini telah disiapkan dengan fondasi arsitektur, standar penulisan kode, sistem pengujian (*testing*), observabilitas (*logging & debugging*), dan modul pengguna/autentikasi yang kuat sebelum implementasi modul/fitur spesifik dimulai.

---

## 📌 Master Governance & Panduan Teknis

Seluruh panduan teknis, aturan rekayasa perangkat lunak, arsitektur, dan konvensi didokumentasikan secara terstruktur di dalam folder [`.agents/`](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents):

1. **Modul User & Autentikasi**: Baca [.agents/USER_AUTH_MODULE.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/USER_AUTH_MODULE.md) untuk kamus data profil pengguna, 3 Role (`SUPERADMIN`, `COACH`, `MEMBER`), checklist riwayat medis, dan panduan teknis autentikasi.
2. **Arsitektur Sistem**: Baca [.agents/ARCHITECTURE.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/ARCHITECTURE.md) untuk memahami arsitektur Next.js 15, Prisma ORM, PostgreSQL, dan Supabase Storage.
3. **Standar Kode & TypeScript**: Baca [.agents/STANDARDS.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/STANDARDS.md) untuk konvensi penamaan file, disiplin TypeScript, dan aturan Server vs Client Components.
4. **Strategi Pengujian (Testing)**: Baca [.agents/TESTING_STRATEGY.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/TESTING_STRATEGY.md) untuk panduan Vitest, unit test, dan E2E testing.
5. **Observabilitas & Logging**: Baca [.agents/OBSERVABILITY_LOGGING.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/OBSERVABILITY_LOGGING.md) untuk standar structured logger, error boundaries, dan healthcheck.
6. **DevOps & Seeding**: Baca [.agents/DEVOPS_CI_CD.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/DEVOPS_CI_CD.md) untuk database seeding dan otomatisasi CI/CD.
7. **Desain & UI/UX**: Baca [.agents/DESIGN_SYSTEM.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/DESIGN_SYSTEM.md) untuk tema modern, konfigurasi shadcn/ui, tipografi, dan responsivitas multi-device.
8. **Pola Keamanan & Akses**: Baca [.agents/SECURITY_RBAC.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/SECURITY_RBAC.md) untuk arsitektur autentikasi, pola proteksi middleware, dan manajemen sesi.
9. **Konvensi Basis Data**: Baca [.agents/DATABASE_GUIDELINES.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/DATABASE_GUIDELINES.md) untuk aturan skema Prisma dan PostgreSQL.

---

## 🚀 Ringkasan Tech Stack Utama
- **Framework:** Next.js 15 (App Router, React 19)
- **Language:** TypeScript 5 (Strict Mode)
- **Database:** PostgreSQL & Prisma ORM
- **Object Storage:** Supabase Storage
- **UI & Styling:** Tailwind CSS + shadcn/ui + Lucide Icons
- **Testing Engine:** Vitest
- **Logging & Monitoring:** Structured Logger & `/api/health` monitoring
- **Database Seeding:** TSX Seeder (`prisma/seed.ts`)
