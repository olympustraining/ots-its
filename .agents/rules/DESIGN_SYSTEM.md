# Design System & UI/UX Guidelines

Dokumen ini mendefinisikan identitas visual, komponen UI, prinsip tata letak (*layout*), dan pedoman responsivitas aplikasi.

---

## 1. Identitas Visual & Estetika

Aplikasi dirancang dengan estetika modern, bersih, dan profesional:
- **Pendekatan Tema**: *Dark Mode & Light Mode* konsisten melalui variabel CSS Tailwind.
- **Palet Warna Netral**:
  - **Background**: `zinc-950` / `slate-900` (Dark) atau `zinc-50` (Light).
  - **Surface / Card**: `zinc-900` dengan border halus `zinc-800` (Dark) atau `white` dengan border `zinc-200` (Light).
  - **Primary Accent**: Warna aksen modern (dapat disesuaikan dengan branding akhir).
  - **Destructive**: `rose-600` untuk tindakan berbahaya, penghapusan, atau status gagal.
  - **Success**: `emerald-500` untuk feedback tindakan berhasil.

---

## 2. Tipografi & Skala Teks

- **Font Utama Antarmuka**: Sans-Serif Modern (**Inter** atau **Geist Sans**) untuk kejelasan data dan teks antarmuka.
- **Font Monospace**: (**Geist Mono**) khusus untuk kode referensi, ID numerik unik, dan nominal angka.
- **Hirarki Ukuran Teks**:
  - `text-2xl` sampai `text-3xl font-bold`: Judul halaman dan ringkasan metrik utama.
  - `text-lg font-semibold`: Sub-header atau judul kartu/modal.
  - `text-sm font-medium`: Label input, tombol, dan sel data tabel.
  - `text-xs text-muted-foreground`: Keterangan bantuan, timestamp, dan catatan sistem.

---

## 3. Desain Responsif & Viewport Standards

Aplikasi dirancang untuk mendukung berbagai ukuran layar secara optimal:

| Breakpoint | Target Perangkat | Pendekatan Layout |
| :--- | :--- | :--- |
| **Desktop (`lg` / `xl`)** | Layar kerja / Monitor kerja | Layout sidebar tetap (*collapsible*), tabel data komprehensif, multi-kolom dashboard. |
| **Tablet (`md`)** | iPad / Tablet operasional | Layout fleksibel, navigasi adaptif, form dialog modal. |
| **Mobile (`sm` / default)** | Smartphone pengguna | **Mobile-First Layout**: Bottom navigation atau drawer menu, tombol berukuran sentuh nyaman (*min 44px*), kartu bertumpuk (*stacked cards*). |

---

## 4. Standar Komponen `shadcn/ui`

Gunakan pustaka komponen resmi `shadcn/ui` berbasis Tailwind CSS dan Radix Primitives:
- **Dialog & Sheet**: Gunakan `Sheet` (drawer samping) untuk konteks navigasi mobile, dan `Dialog` untuk konfirmasi atau formulir di desktop.
- **Table**: Tabel data wajib mendukung state pencarian, filter status, dan pagination yang efisien.
- **Badge**: Menampilkan status dengan indikator warna semantik yang konsisten.
- **Toast Notifications (`Sonner`)**: Memberikan umpan balik langsung (sukses, peringatan, atau error) pada setiap tindakan pengguna.
