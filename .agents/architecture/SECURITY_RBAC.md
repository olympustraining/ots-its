# Security & Access Control Architecture

Dokumen ini mendefinisikan arsitektur keamanan, otentikasi, dan pola otorisasi kontrol akses untuk aplikasi.

---

## 1. Arsitektur Pertahanan Berlapis (Defense-in-Depth)

Sistem menerapkan prinsip pertahanan berlapis untuk memastikan keamanan data:

```mermaid
graph TD
    A["Request Masuk"] --> B["Lapis 1: Next.js Edge Middleware"]
    B -->|Lolos Sesi Valid| C["Lapis 2: Server Action Authorization Guards"]
    C -->|Lolos Izin Hak Akses| D["Lapis 3: Database Scoped Query"]
    D --> E["Data / Respon Aman"]

    B -->|Tidak Ada Sesi| F["Redirect / Login"]
    C -->|Izin Ditolak| G["Error 403 Forbidden"]
```

### Lapis 1: Next.js Middleware (`src/middleware.ts`)
Setiap request disaring sebelum halaman sempat di-render:
- Memeriksa keabsahan token/cookie sesi.
- Mengalihkan pengguna yang belum login ke halaman autentikasi.
- Mencegah akses ke rute terproteksi jika pengguna tidak memenuhi kriteria izin rute tersebut.

### Lapis 2: Server Action Authorization Guards
Di setiap fungsi backend mutasi data, validasi sesi dan izin wajib dipanggil sebelum menyentuh database:
```typescript
export async function assertAuthorized(requiredPermission?: string) {
  const session = await getSession();
  if (!session) {
    throw new Error("UNAUTHORIZED: Sesi tidak ditemukan.");
  }
  // Verifikasi izin spesifik jika ditentukan
  return session;
}
```

### Lapis 3: Scoped Database Queries
Setiap pengambilan atau perubahan data wajib diikat pada kepemilikan data pengguna atau tenant yang sah untuk mencegah celah *IDOR (Insecure Direct Object Reference)*.

---

## 2. Keamanan Sesi & Password

1. **Hashing Password**: Menggunakan algoritma modern dengan salt tinggi (**Argon2id** atau **Bcrypt**). Dilarang keras menyimpan password dalam teks terbuka (*plain text*).
2. **Cookie Sesi Aman**:
   - `httpOnly: true`: Mencegah pembacaan cookie oleh skrip JavaScript sisi client (proteksi terhadap XSS).
   - `secure: true`: Cookie hanya dikirimkan melalui protokol terenkripsi HTTPS di lingkungan produksi.
   - `sameSite: "lax"`: Melindungi aplikasi dari serangan CSRF.
3. **Penyimpanan Variabel Lingkungan**:
   - Kredensial rahasia (Database Secret, API Private Keys) wajib disimpan di berkas `.env` server.
   - Variabel yang boleh diakses oleh browser wajib diawali dengan awalan publik eksplisit (`NEXT_PUBLIC_`).
