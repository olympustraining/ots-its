# Design System & UI/UX Guidelines
## Olympus Training System × ITS Integrated Fitness Program

Dokumen ini mendefinisikan identitas visual resmi, palet warna, tipografi, komponen data biometrik, serta pedoman tata letak antarmuka (*UI/UX*) untuk sistem OTS-ITS.

---

## 1. Identitas Visual & Estetika Utama

Sistem dirancang dengan estetika **"High-Performance Sport Science Hub"**:
- **Default Mode**: **Light Mode Bersih** (`bg-slate-50` / `#F8FAFC` dengan kartu `bg-white`).
- **Dark Mode Support**: Mode gelap berbasis konsol teknologi (`bg-[#0A111E]` dengan kartu `#0F172A`).
- **Prinsip Tampilan**: Bersih, presisi, berenergi tinggi, dan terstruktur seperti laboratorium performa atletik modern.

---

## 2. Palet Warna & Token Desain

### A. Core Brand Tokens (ITS × Olympus)
| Token Tailwind / CSS | Nilai Hex / HSL | Peruntukan & Panduan |
| :--- | :--- | :--- |
| `primary` / `brand.navy` | `#012A60` (`214 98% 19%`) | **Warna Utama (ITS Deep Navy)**. Digunakan untuk navbar desktop, tombol aksi utama (*primary button*), judul besar, dan header tabel. |
| `accent` / `brand.orange` | `#FF5A1F` (`16 100% 56%`) | **Aksen Vitalitas (Olympus Flame Orange)**. Digunakan untuk CTA khusus, badge aktif, indikator denyut nadi, dan skor kesiapan. |
| `brand.cyan` | `#00A3E0` | **Aksen Sekunder (ITS Cyan)**. Digunakan untuk batas aktif (*active border*), tren grafik positif, dan sorotan metrik. |
| `background` | `#F8FAFC` (`210 20% 98%`) | Latar belakang kanvas utama aplikasi. |
| `card` | `#FFFFFF` (`0 0% 100%`) | Permukaan kartu dengan border halus `border-slate-200/80` dan radius sudut seragam `rounded-md`. |

### B. Tri-Pillar Program Color System
Setiap program kebugaran memiliki token warna fungsional:
```tsx
// 1. FoundFit Strength (Kekuatan Fungsional)
className="bg-sky-50 text-sky-800 border-sky-200" // atau text-program-strength-text bg-program-strength-bg

// 2. Zumba Cardio (Kardio Energik)
className="bg-orange-50 text-orange-800 border-orange-200" // atau text-program-zumba-text bg-program-zumba-bg

// 3. Yoga & Mobility (Fleksibilitas & Pemulihan)
className="bg-emerald-50 text-emerald-800 border-emerald-200" // atau text-program-yoga-text bg-program-yoga-bg
```

### C. Indikator Status & Kesehatan Biometrik
- **Kondisi Baik / Optimal**: `emerald-600` (`#10B981`)
- **Kondisi Cukup / Sedang**: `amber-500` (`#F59E0B`)
- **Peringatan / Kelelahan Tinggi / Cedera**: `rose-600` (`#E11D48`)

---

## 3. Tipografi & Representasi Data

1. **Antarmuka Utama (Sans-Serif)**:
   - Gunakan **Geist Sans** (font resmi standar shadcn/ui by Vercel) untuk seluruh komponen antarmuka, tipografi navigasi, tombol, dan kartu.
   - Judul Halaman: `text-2xl` sampai `text-3xl font-bold tracking-tight text-brand-navy`.
   - Sub-label & Body: `text-sm font-medium text-slate-600`.
2. **Metrik Biometrik & Telemetri (Monospace / Tabular)**:
   - Gunakan **Geist Mono** (`font-mono tabular-nums`) untuk semua angka telemetri agar tidak bergeser (*jitter-free*).
   - Format:
     - $VO_2max$: `44.8 ml/kg/min`
     - Kekuatan Relatif: `1.68`
     - Persentase Lemak Tubuh: `16.9%`
     - Target Nutrisi: `2.100 kkal (P: 30%, K: 50%, L: 20%)`

---

## 4. Standar Komponen & Anatomi Kartu

- **Radius Sudut (*Border Radius*) — Standar Mutlak `rounded-md`**:
  - **Aturan Baku**: Seluruh komponen antarmuka (**Kartu, Dialog/Modal, Tombol, Form Input, Dropdown, Navigasi, Badge, Avatar**) **WAJIB menggunakan `rounded-md`** (`0.375rem` / `6px`).
  - **Dilarang**: Dilarang keras menggunakan `rounded-xl`, `rounded-2xl`, atau `rounded-3xl` yang membulat berlebihan.
  - **Filosofi Visual**: Desain OTS-ITS menganut estetika laboratorium sains olahraga berperforma tinggi (*high-performance sport science*) yang presisi, tegas, modern, dan terstruktur rapi (*clean-cut and sharp*).
- **Elevasi & Border**:
  - Hindari drop-shadow hitam pekat yang berlebihan.
  - Gunakan `shadow-xs` atau `shadow-sm hover:shadow-md transition-shadow` dikombinasikan dengan `border border-slate-200/80`.
- **Komponen Khas Sport Science**:
  - **Readiness Score Ring**: Lingkaran skor kesiapan (skala 0–100%) dengan badge predikat (*Baik, Cukup, Waspada*).
  - **Daily Wellness Sliders**: Slider 1–7 untuk *Fatigue*, *Stress*, *Motivation*, dan *Soreness*.
  - **QR Code Attendance Pass**: Akses instan pada layar utama member untuk presensi kelas.

---

## 5. Viewport & Responsivitas Antarmuka

| Role | Viewport Utama | Pola Antarmuka |
| :--- | :--- | :--- |
| **Member** | **Mobile-First (`< 768px`)** | Navigasi bawah (*bottom bar*) atau drawer, kartu vertikal bertumpuk, kartu kelas hari ini, dan akses presensi cepat 1 sentuhan. |
| **Coach** | **Tablet & Desktop (`md` / `lg`)** | Matriks input data cepat (pengujian fisik massal), daftar presensi kelas, penanda riwayat medis atlet. |
| **Superadmin** | **Desktop (`xl`)** | Sidebar statis, pusat komando analitik, utilisasi fasilitas gym, dan tren kebugaran sivitas akademika ITS. |
