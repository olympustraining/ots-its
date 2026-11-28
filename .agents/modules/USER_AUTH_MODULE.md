# Modul User & Autentikasi (User & Auth Module Documentation)

Dokumen ini adalah panduan referensi resmi untuk modul **Pengguna (User)** dan **Autentikasi (Auth)** pada sistem Olympus Training System.

---

## 1. Filosofi & Tiga Peran Utama (*The 3 Roles*)

Sistem menerapkan model akses berbasis 3 peran dengan arsitektur profil terisolasi:

```text
┌─────────────────────────────────────────────────────────────────┐
│                       Tabel: users                              │
│       (id, name, username, phone, email, password, role)        │
└───────────────┬─────────────────────────────────┬───────────────┘
                │                                 │
        Role: SUPERADMIN & COACH            Role: MEMBER
                │                                 │
                ▼                                 ▼
         [Akun Staf Bersih]             [Relasi 1-ke-1 Wajib]
   (Tidak ada data fisik & medis)                 │
                                                  ▼
                                       Tabel: member_profiles
                                  - Identitas Personal Lengkap
                                  - Kontak Darurat (Emergency)
                                  - Data Fisik (Tinggi / Berat)
                                  - Checklist Riwayat Medis
```

| Role | Karakteristik Akun | Profil yang Dimiliki |
| :--- | :--- | :--- |
| **`SUPERADMIN`** | Pengelola sistem tertinggi (Full Control). | Cukup tabel `users` (punya `name: "Super Administrator"`). **Tidak memiliki `member_profiles`**. |
| **`COACH`** | Pelatih / Instruktur gym. | Cukup tabel `users` (punya `name: "Coach [Nama]"`). **Tidak memiliki `member_profiles`**. |
| **`MEMBER`** | Anggota / Atlet gym. | Memiliki relasi 1-to-1 ke tabel **`member_profiles`** (wajib untuk keselamatan olahraga). |

> **Aturan Registrasi**: Sistem menggunakan **Pendaftaran Tertutup**. Pembuatan akun baru (Member, Coach, Superadmin) dilakukan dari dalam dashboard oleh pengguna dengan hak akses **SUPERADMIN**. Tidak tersedia formulir registrasi mandiri untuk umum di web publik.

---

## 2. Kamus Data (*Data Dictionary*)

### A. Tabel Kredensial & Akun: `users`
Tabel akun inti untuk seluruh role sistem.

| Kolom | Tipe Data | Keterangan |
| :--- | :--- | :--- |
| `id` | `UUID (String)` | Primary Key unik. |
| `name` | `String (Nullable)` | Nama tampilan umum staf (misal: *"Super Administrator"* atau *"Coach Alex"*). |
| `phone` | `String (Unique)` | **Pengenal Utama Login**. Nomor WhatsApp/HP (otomatis dinormalisasi ke `628...`). |
| `username` | `String (Unique, Nullable)` | Pengenal login sistem (misal: `administrator`). |
| `email` | `String (Unique, Nullable)` | Pengenal alternatif opsional. |
| `password_hash` | `String` | Kata sandi terenkripsi satu arah menggunakan **Bcrypt** (salt 10). |
| `role` | `Role (Enum)` | Hak akses: `SUPERADMIN`, `COACH`, atau `MEMBER` (default: `MEMBER`). |
| `is_active` | `Boolean` | Saklar status akun (default: `true`). Jika `false`, login ditolak otomatis. |
| `created_at` | `DateTime` | Waktu akun pertama kali didaftarkan. |

---

### B. Tabel Khusus Member: `member_profiles`
Hanya dibuat untuk pengguna dengan `role: MEMBER`.

| Kolom | Tipe Data | Keterangan |
| :--- | :--- | :--- |
| `user_id` | `UUID (Foreign Key)` | Terhubung langsung ke `users.id` dengan relasi *Cascading Delete*. |
| `nama_lengkap` | `String` | Nama lengkap resmi member. |
| `nama_panggilan` | `String (Nullable)` | Nama sapaan personal untuk kasir / coach (misal: *"Kak Dimas"*). |
| `gender` | `Gender (MALE / FEMALE)` | Jenis kelamin member. |
| `tanggal_lahir` | `DateTime (Nullable)` | Untuk kalkulasi usia otomatis dan program promo ulang tahun. |
| `tempat_lahir` | `String (Nullable)` | Tempat kelahiran member. |
| `foto_url` | `String (Nullable)` | URL foto profil yang tersimpan di Supabase Object Storage. |
| **Kontak Darurat** | | |
| `nama_kontak_darurat` | `String (Nullable)` | Nama kerabat/keluarga yang bisa dihubungi saat darurat latihan. |
| `hubungan_kontak_darurat` | `String (Nullable)` | Hubungan (Orang Tua / Pasangan / Saudara / Teman). |
| `nomor_kontak_darurat` | `String (Nullable)` | Nomor telepon aktif kontak darurat. |
| **Data Fisik Dasar** | | |
| `tinggi_badan` | `Float (Nullable)` | Tinggi badan member dalam satuan sentimeter (cm). |
| `berat_badan` | `Float (Nullable)` | Berat badan member dalam satuan kilogram (kg). |
| `golongan_darah` | `String (Nullable)` | Golongan darah (A / B / AB / O). |
| **Riwayat Kesehatan** | | |
| `kondisi_medis` | `String[] (Array)` | Daftar tag riwayat medis tercentang (misal: `["ASMA", "CEDERA_LUTUT"]`). |
| `catatan_medis` | `String (Nullable)` | Catatan medis bebas / instruksi dokter khusus. |

---

## 3. Daftar Kategori Riwayat Medis (*Health Checklist*)

Didefinisikan di `src/lib/constants/medical-conditions.ts` untuk keperluan form centang saat pendaftaran member:

```text
1. KARDIOVASKULAR & PERNAPASAN
   - [ ] HIPERTENSI (Tekanan Darah Tinggi)
   - [ ] HIPOTENSI (Tekanan Darah Rendah)
   - [ ] PENYAKIT_JANTUNG (Riwayat Penyakit Jantung / Nyeri Dada)
   - [ ] ASMA (Asma / Gangguan Sesak Napas)

2. TULANG, SENDI & OTOT (MUSKULOSKELETAL)
   - [ ] CEDERA_LUTUT (ACL / Meniscus / Nyeri Sendi Lutut)
   - [ ] CEDERA_PUNGGUNG (Saraf Kejepit / Nyeri Punggung Bawah / HNP)
   - [ ] CEDERA_BAHU (Dislokasi / Rotator Cuff)
   - [ ] CEDERA_ENGKEL (Pergelangan Kaki / Sprain)
   - [ ] RIWAYAT_PATAH_TULANG (Pernah Patah Tulang / Pasang Pen)

3. METABOLIK & LAINNYA
   - [ ] DIABETES (Diabetes Melitus)
   - [ ] KOLESTEROL_TINGGI (Kolesterol Tinggi)
   - [ ] VERTIGO_ANEMIA (Vertigo / Mudah Pusing / Pingsan)
   - [ ] ALERGI (Riwayat Alergi Berat)
   - [ ] KEHAMILAN (Sedang Hamil - Khusus Wanita)
```

---

## 4. Panduan Pengembang (Developer Usage Guide)

### Memeriksa Sesi & Nama Pengguna:
```typescript
import { getSession } from "@/lib/auth/session";

export default async function AnyComponent() {
  const session = await getSession();
  if (!session) return null;

  // Nama otomatis mengambil nama member atau nama tampilan staf
  console.log("Nama Pengguna:", session.namaLengkap);
  console.log("Role Pengguna:", session.role); // "SUPERADMIN" | "COACH" | "MEMBER"
}
```

### Melindungi Mutasi Data Berdasarkan Role:
```typescript
import { getSession } from "@/lib/auth/session";

export async function adminAction() {
  const session = await getSession();
  if (!session || session.role !== "SUPERADMIN") {
    throw new Error("FORBIDDEN: Hanya Superadmin yang diizinkan.");
  }
}

export async function coachOrAdminAction() {
  const session = await getSession();
  if (!session || (session.role !== "SUPERADMIN" && session.role !== "COACH")) {
    throw new Error("FORBIDDEN: Hanya Pelatih atau Superadmin yang diizinkan.");
  }
}
```
