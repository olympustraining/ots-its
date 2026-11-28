# .agents - Master Knowledge Base & System Governance

Folder `.agents/` adalah sumber kebenaran tunggal (*Single Source of Truth*) mengenai arsitektur, standar penulisan kode, penjaminan mutu (*testing & observability*), keamanan, desain antarmuka, dan konvensi basis data.

---

## Daftar Dokumen & Panduan

| Dokumen | Deskripsi & Cakupan |
| :--- | :--- |
| [USER_AUTH_MODULE.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/USER_AUTH_MODULE.md) | Panduan lengkap modul User & Auth: Kamus data tabel `users` & `profiles`, 3 Role (`SUPERADMIN`, `COACH`, `MEMBER`), checklist riwayat medis, alur sesi, dan contoh kode pengembang. |
| [ARCHITECTURE.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/ARCHITECTURE.md) | Blueprint arsitektur teknis: Next.js App Router, Prisma ORM, PostgreSQL, Supabase Storage, pemisahan Server vs Client Components, dan alur Server Actions. |
| [STANDARDS.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/STANDARDS.md) | Standar coding TypeScript ketat, konvensi penamaan, struktur direktori proyek, pola penanganan error (*Error Handling*), dan format komit. |
| [DESIGN_SYSTEM.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/DESIGN_SYSTEM.md) | Pedoman UI/UX, tema warna modern, konfigurasi `shadcn/ui` + Tailwind CSS, tipografi, dan responsivitas multi-device (Desktop, Tablet, Mobile). |
| [SECURITY_RBAC.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/SECURITY_RBAC.md) | Pola arsitektur otentikasi, proteksi middleware, pengamanan sesi cookie `httpOnly`, dan pola otorisasi role fleksibel. |
| [DATABASE_GUIDELINES.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/DATABASE_GUIDELINES.md) | Standar perancangan skema PostgreSQL dengan Prisma: konvensi penamaan, audit timestamps, relasi foreign key, dan strategi indeks. |
| [TESTING_STRATEGY.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/TESTING_STRATEGY.md) | Strategi pengujian piramida (Unit, Integrasi, E2E), panduan Vitest, konvensi penulisan tes, dan verifikasi otomatis. |
| [OBSERVABILITY_LOGGING.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/OBSERVABILITY_LOGGING.md) | Standar structured logging (`src/lib/logger.ts`), penanganan error global (`error.tsx`), dan pemantauan endpoint `/api/health`. |
| [DEVOPS_CI_CD.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/DEVOPS_CI_CD.md) | Standar database seeding (`prisma/seed.ts`), pipeline CI/CD GitHub Actions, dan pengelolaan variabel lingkungan. |
