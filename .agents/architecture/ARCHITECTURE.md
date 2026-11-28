# System Architecture Blueprint

Dokumen ini mendefinisikan arsitektur teknis menyeluruh untuk aplikasi web.

---

## 1. Core Tech Stack Matrix

| Komponen | Pilihan Teknologi | Alasan Pemilihan |
| :--- | :--- | :--- |
| **Framework** | **Next.js 15 (App Router)** | Fullstack terpadu, Server Components untuk performa cepat, Route Handlers untuk API internal, Server Actions untuk mutasi data instan. |
| **Bahasa** | **TypeScript 5.x (Strict Mode)** | Menjamin keamanan tipe data, mencegah runtime error, autocompletion optimal di editor. |
| **Database** | **PostgreSQL** | Relasi data kuat (ACID compliant), performa andal, mendukung tipe data modern. |
| **ORM / Data Layer** | **Prisma ORM** | Schema deklaratif, migrasi otomatis, type-safe queries, dilengkapi Prisma Studio untuk inspeksi visual. |
| **Storage (File/Foto)** | **Supabase Storage** (Object Storage) | Menampung aset media/berkas unggahan. Database hanya menyimpan URL teksnya. |
| **Styling & UI** | **Tailwind CSS v4 + shadcn/ui** | Komponen UI modern, performa tinggi, mudah dikustomisasi, aksesibel (Radix UI primitives). |
| **State & Data Fetching** | **Server Actions & React Server Components** | Mutasi data aman di server dengan validasi skema runtime (Zod), revalidasi data instan via `revalidatePath()`. |
| **Ikonografi** | **Lucide Icons** | Koleksi ikon konsisten, ringan, dan modern. |

---

## 2. Diagram Alur Sistem (High-Level Architecture)

```mermaid
graph TD
    subgraph Clients["Client Touchpoints"]
        A1["💻 Desktop Viewport (Admin / Workstation)"]
        A2["📱 Mobile & Tablet Viewport (Responsive / PWA)"]
    end

    subgraph SecurityLayer["Security & Gateway Layer"]
        B1["Next.js Middleware (Session & Route Guard)"]
    end

    subgraph AppServer["Next.js Fullstack Engine"]
        C1["React Server Components (RSC - Fast Query & Pre-render)"]
        C2["Client Components (Interactive UI, Modals, Forms)"]
        C3["Server Actions (Secure Mutation Layer)"]
        C4["Route Handlers (/api - Webhooks & External Integration)"]
    end

    subgraph DataLayer["Data & Cloud Services"]
        D1[("PostgreSQL Database")]
        D2["Prisma ORM Client"]
        D3["Supabase Storage (Object Storage)"]
    end

    A1 -->|HTTPS| B1
    A2 -->|HTTPS| B1

    B1 --> C1
    B1 --> C2
    B1 --> C3
    B1 --> C4

    C1 --> D2
    C3 --> D2
    C4 --> D2
    D2 --> D1

    C2 -->|Direct File Upload| D3
```

---

## 3. Struktur Direktori Proyek (Modular Directory Layout)

Struktur folder mengadopsi standar Next.js App Router dengan pemisahan lapisan logika yang jelas:

```text
/
├── .agents/                    # Dokumen aturan, arsitektur, dan standar sistem
├── prisma/
│   ├── schema.prisma           # Skema master database PostgreSQL
│   └── migrations/             # Riwayat migrasi database
├── public/                     # Aset statis (logo, favicon, font)
├── src/
│   ├── app/                    # Next.js App Router (Routing & Halaman)
│   │   ├── (auth)/             # Route group autentikasi (login, logout, reset)
│   │   ├── (dashboard)/        # Route group halaman terproteksi
│   │   ├── api/                # API Route Handlers (Webhooks, integrasi)
│   │   ├── layout.tsx          # Root layout utama
│   │   └── page.tsx            # Halaman awal / landing
│   │
│   ├── components/             # Reusable UI Components
│   │   ├── ui/                 # Komponen dasar shadcn/ui (Button, Dialog, Table, Input, dll)
│   │   ├── shared/             # Komponen global (Navbar, Sidebar, UserNav, Header)
│   │   └── forms/              # Komponen formulir
│   │
│   ├── lib/                    # Utilitas konfigurasi
│   │   ├── prisma.ts           # Prisma Client singleton instance
│   │   ├── auth.ts             # Logika verifikasi sesi & otentikasi
│   │   ├── storage.ts          # Utilitas koneksi Supabase Storage
│   │   └── utils.ts            # Helper function umum (cn, formatters)
│   │
│   ├── server/                 # Logika bisnis sisi server (Server Actions & Services)
│   │   ├── actions/            # Server actions terisolasi per domain
│   │   └── services/           # Logika pemrosesan data & integrasi pihak ketiga
│   │
│   ├── types/                  # Definisi TypeScript global
│   └── middleware.ts           # Interceptor rute global & pengunci hak akses
│
├── .env.example                # Template variabel lingkungan
├── package.json
└── tsconfig.json
```

---

## 4. Alur Data & Mutasi (Data Flow Pattern)

1. **Pembacaan Data (Query)**:
   - Dilakukan langsung di **React Server Components (RSC)** menggunakan Prisma Client.
   - Tanpa perlu membuat endpoint API `GET` manual, data diambil langsung di server dengan latensi rendah ke database.

2. **Perubahan Data (Mutation)**:
   - Menggunakan **Next.js Server Actions** yang divalidasi dengan library schema validator (**Zod**).
   - Memanggil `revalidatePath()` agar data tabel atau tampilan antarmuka langsung diperbarui tanpa reload browser.

3. **Keamanan Eksekusi**:
   - Setiap Server Action wajib memvalidasi sesi aktif pengguna sebelum menjalankan kueri ke database.
