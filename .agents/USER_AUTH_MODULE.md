# Modul User & Autentikasi (User & Auth Module Documentation)

Dokumen ini adalah panduan referensi resmi untuk modul **Pengguna (User)** dan **Autentikasi (Auth)** pada sistem Olympus Training System.

---

## 1. Filosofi & Tiga Peran Utama (*The 3 Roles*)

Sistem menerapkan model akses berbasis 3 peran yang terisolasi secara ketat:

```prisma
enum Role {
  SUPERADMIN   // Pengelola sistem tertinggi (Full control, manajemen staf & master data)
  COACH        // Pelatih / Instruktur (Akses jadwal klien, evaluasi latihan)
  MEMBER       // Anggota / Atlet (Akses jadwal, profil pribadi, riwayat kesehatan)
}
```

> **Aturan Registrasi**: Sistem menggunakan **Pendaftaran Tertutup**. Seluruh pembuatan akun baru (Member, Coach, Staf) dilakukan dari dalam dashboard oleh pengguna dengan hak akses **SUPERADMIN**. Tidak tersedia formulir registrasi mandiri untuk umum di web publik.

---

## 2. Kamus Data (*Data Dictionary*)

Data pengguna dipisahkan secara modular menjadi 2 tabel dengan relasi 1-ke-1 (*One-to-One*):

### A. Tabel Kredensial: `users`
Fokus murni untuk keperluan login, keamanan, dan otentikasi cepat.

| Kolom | Tipe Data | Keterangan |
| :--- | :--- | :--- |
| `id` | `UUID (String)` | Primary Key unik. |
| `phone` | `String (Unique)` | **Pengenal Utama Login**. Format standar nomor WhatsApp/HP (otomatis dinormalisasi ke `628...`). |
| `username` | `String (Unique, Nullable)` | Pengenal alternatif login sistem (misal: `administrator`). |
| `email` | `String (Unique, Nullable)` | Pengenal alternatif opsional (misal: `admin@system.local`). |
| `password_hash` | `String` | Kata sandi terenkripsi satu arah menggunakan **Bcrypt** (salt 10). |
| `role` | `Role (Enum)` | Hak akses pengguna: `SUPERADMIN`, `COACH`, atau `MEMBER` (default: `MEMBER`). |
| `is_active` | `Boolean` | Saklar status akun (default: `true`). Jika `false`, login ditolak otomatis. |
| `created_at` | `DateTime` | Waktu akun pertama kali didaftarkan. |

---

### B. Tabel Detail: `profiles`
Menyimpan identitas pribadi, kontak darurat, data fisik, dan riwayat kesehatan.

| Kolom | Tipe Data | Keterangan |
| :--- | :--- | :--- |
| `user_id` | `UUID (Foreign Key)` | Terhubung langsung ke `users.id` dengan relasi *Cascading Delete*. |
| `nama_lengkap` | `String` | Nama lengkap resmi pengguna. |
| `nama_panggilan` | `String (Nullable)` | Nama sapaan personal untuk kasir / coach (misal: *"Kak Dimas"*). |
| `gender` | `Gender (MALE / FEMALE)` | Jenis kelamin. Penting untuk pembagian loker, program latihan, dan metabolisme. |
| `tanggal_lahir` | `DateTime (Nullable)` | Untuk kalkulasi usia otomatis dan program ulang tahun. |
| `tempat_lahir` | `String (Nullable)` | Tempat kelahiran. |
| `foto_url` | `String (Nullable)` | URL foto profil yang tersimpan di Supabase Object Storage. |
| **Kontak Darurat** | | |
| `nama_kontak_darurat` | `String (Nullable)` | Nama kerabat/keluarga yang bisa dihubungi saat darurat. |
| `hubungan_kontak_darurat` | `String (Nullable)` | Hubungan (Orang Tua / Pasangan / Saudara / Teman). |
| `nomor_kontak_darurat` | `String (Nullable)` | Nomor telepon aktif kontak darurat. |
| **Data Fisik Dasar** | | |
| `tinggi_badan` | `Float (Nullable)` | Tinggi badan dalam satuan sentimeter (cm). |
| `berat_badan` | `Float (Nullable)` | Berat badan dalam satuan kilogram (kg). |
| `golongan_darah` | `String (Nullable)` | Golongan darah (A / B / AB / O). |
| **Riwayat Kesehatan** | | |
| `kondisi_medis` | `String[] (Array)` | Daftar tag riwayat medis tercentang (misal: `["ASMA", "CEDERA_LUTUT"]`). |
| `catatan_medis` | `String (Nullable)` | Catatan medis bebas / instruksi dokter khusus. |

---

## 3. Daftar Kategori Riwayat Medis (*Health Checklist*)

Didefinisikan di `src/lib/constants/medical-conditions.ts` untuk keperluan form centang di antarmuka pendaftaran:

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

## 4. Alur Autentikasi & Keamanan Sesi

```mermaid
sequenceDiagram
    autonumber
    actor Pengguna
    participant Login as Halaman /login
    participant Action as loginAction()
    participant DB as Supabase PostgreSQL
    participant Session as Jose JWT & Cookies

    Pengguna->>Login: Masukkan Identifier (WhatsApp/Username/Email) + Password
    Login->>Action: Kirim data login via Server Action
    Action->>Action: Deteksi & normalisasi nomor HP
    Action->>DB: Cari User & include Profile
    DB-->>Action: Data User & Profile
    Action->>Action: Verifikasi bcrypt.compare(password, passwordHash)
    alt Kredensial Valid
        Action->>Session: createSession({ userId, role, username, namaLengkap })
        Session-->>Action: Pasang httpOnly secure cookie
        Action->>DB: Catat ke AuditLog
        Action-->>Login: Sukses!
        Login->>Pengguna: Redirect ke /dashboard
    else Gagal
        Action-->>Login: Kembalikan pesan error
    end
```

---

## 5. Panduan Pengembang (Developer Usage Guide)

### Memeriksa Sesi Aktif di Komponen Server:
```typescript
import { getSession } from "@/lib/auth/session";

export default async function AnyServerComponent() {
  const session = await getSession();
  
  if (!session) {
    // Pengguna belum login
  }

  console.log("Role pengguna:", session.role); // "SUPERADMIN" | "COACH" | "MEMBER"
  console.log("Nama lengkap:", session.namaLengkap);
}
```

### Melindungi Mutasi Data Berdasarkan Role (Server Actions):
```typescript
import { getSession } from "@/lib/auth/session";

export async function adminOnlyAction() {
  const session = await getSession();
  
  if (!session || session.role !== "SUPERADMIN") {
    throw new Error("FORBIDDEN: Tindakan ini hanya boleh dijalankan oleh Superadmin.");
  }

  // Lanjutkan mutasi database...
}
```
