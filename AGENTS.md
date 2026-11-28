# Olympus Training System - Agent & Developer Entry Point

Selamat datang di repositori **Olympus Training System (OTS)**. 

Repositori ini telah disiapkan dengan fondasi arsitektur enterprise, standar penulisan kode, sistem pengujian (*testing*), observabilitas (*logging & debugging*), modul pengguna/autentikasi terisolasi, serta pipeline DevOps otomatis.

---

## 📌 Master Governance & Panduan Teknis

Seluruh panduan teknis, aturan rekayasa perangkat lunak, arsitektur, dan konvensi didokumentasikan secara terstruktur di dalam folder [`.agents/`](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents):

### 1. 🏛️ Arsitektur Sistem (`.agents/architecture/`)
- [ARCHITECTURE.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/architecture/ARCHITECTURE.md) - Arsitektur Next.js 15, Prisma ORM, PostgreSQL, dan alur Server Actions.
- [DATABASE_GUIDELINES.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/architecture/DATABASE_GUIDELINES.md) - Konvensi skema Prisma, indexing, dan aturan relasi database.
- [SECURITY_RBAC.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/architecture/SECURITY_RBAC.md) - Pola keamanan 3 lapis, manajemen sesi Jose JWT, dan proteksi middleware.

### 2. 📏 Aturan & Standar Coding (`.agents/rules/`)
- [CODE_STANDARDS.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/rules/CODE_STANDARDS.md) - Standar TypeScript strict mode, konvensi penamaan file, dan error handling.
- [DESIGN_SYSTEM.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/rules/DESIGN_SYSTEM.md) - Tema modern, konfigurasi shadcn/ui + Tailwind CSS, dan responsivitas.
- [TESTING_STRATEGY.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/rules/TESTING_STRATEGY.md) - Panduan Vitest, pengujian unit, dan standar kualitas.

### 3. 📦 Dokumentasi Modul Fitur (`.agents/modules/`)
- [USER_AUTH_MODULE.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/modules/USER_AUTH_MODULE.md) - Panduan lengkap modul User & Auth, kamus data `users` & `member_profiles`, 3 Role (`SUPERADMIN`, `COACH`, `MEMBER`), dan checklist medis ber-kategori.

### 4. ⚙️ Operasional & DevOps (`.agents/operations/`)
- [DEVOPS_CI_CD.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/operations/DEVOPS_CI_CD.md) - Panduan Docker, docker-compose, database seeding, dan GitHub Actions CI/CD.
- [OBSERVABILITY_LOGGING.md](file:///Users/mac/Workspace/Olympus/OTS-ITS/.agents/operations/OBSERVABILITY_LOGGING.md) - Standar structured logger, global error boundary, dan healthcheck `/api/health`.

---

## 🚀 Ringkasan Tech Stack Utama
- **Framework:** Next.js 15 (App Router, React 19)
- **Language:** TypeScript 5 (Strict Mode)
- **Database:** PostgreSQL (Cloud Supabase) & Prisma ORM
- **Object Storage:** Supabase Storage
- **UI & Styling:** Tailwind CSS + shadcn/ui + Lucide Icons
- **Testing Engine:** Vitest
- **Logging & Monitoring:** Structured Logger & `/api/health` monitoring
- **DevOps:** Docker, docker-compose, & GitHub Actions CI/CD

---

<!-- antislop:start -->
## antislop
For UI, copy, people, mobile layout, or code comments work, read these installed skill files directly (use these paths even if a same-named global skill exists):
- Core filter, always on: `antislop`: `.agents/skills/antislop/SKILL.md`
- UI / visual: `antislop-ui`: `.agents/skills/antislop-ui/SKILL.md`
- Copy & text: `antislop-copywriting`: `.agents/skills/antislop-copywriting/SKILL.md`
- People: `antislop-human`: `.agents/skills/antislop-human/SKILL.md`
- Mobile / responsive: `antislop-layoutmobile`: `.agents/skills/antislop-layoutmobile/SKILL.md`
- Code comments: `antislop-code`: `.agents/skills/antislop-code/SKILL.md`
Before starting, follow the core's "Two Usage Modes" section in strict order: explicit session instruction first, then global preference, then ask. A session instruction always wins. For a resolved mode, say `antislop active: <mode> (session override).` or `antislop active: <mode> (global preference).` once before presenting findings or making edits, using the actual mode and source. Acknowledging the user's request without naming the source does not replace this notice.
Only an explicit choice of antislop during or after selects a session mode. A request to review, audit, or avoid file edits does not select a mode; read the global preference in that case. Another skill's mode does not select antislop's mode.
If the mode is unresolved, ask during/after and end the response; wait for the answer before any UI review, planning, or concept. For read-only tasks, put the active-mode notice only at the start of the final answer, never in progress messages. For editing tasks, announce before the first edit and omit it from the final answer.
To update antislop later: `npx antislop-ai --update`, or run `npx antislop-ai` and pick Overwrite them.
<!-- antislop:end -->
