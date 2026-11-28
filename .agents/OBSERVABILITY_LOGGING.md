# Observability, Logging & Debugging Guidelines

Dokumen ini mengatur standar pencatatan aktivitas sistem (*logging*), penanganan error (*error handling*), dan pemantauan kesehatan aplikasi (*healthcheck*).

---

## 1. Standar Structured Logging

Penggunaan `console.log` mentah di kode server dilarang keras di lingkungan produksi. Wajib menggunakan modul logger terstruktur yang tersedia di `src/lib/logger.ts`.

### Level Logging:
- **`DEBUG`**: Informasi detail internal yang hanya aktif pada lingkungan pengembangan (`development`).
- **`INFO`**: Informasi alur normal sistem (misal: "User login berhasil", "Data berhasil diperbarui").
- **`WARN`**: Situasi tidak biasa yang perlu diperhatikan tetapi tidak menghentikan aplikasi (misal: percobaan login gagal).
- **`ERROR`**: Kesalahan sistem yang menyebabkan suatu operasi gagal (misal: kueri database gagal, integrasi eksternal putus).

### Contoh Penggunaan Logger:
```typescript
import { logger } from "@/lib/logger";

// Info normal
logger.info("Pengguna berhasil login", {
  context: "AUTH",
  data: { userId: user.id, username: user.username },
});

// Error dengan stack trace
try {
  // operasi
} catch (error) {
  logger.error("Gagal memproses data", {
    context: "TRANSACTION",
    error,
  });
}
```

---

## 2. Penanganan Error Global (Error Boundaries)

1. **`src/app/error.tsx`**: Menangkap kesalahan runtime di tingkat halaman dan komponen tanpa membuat seluruh aplikasi *crash*.
2. **`src/app/not-found.tsx`**: Menyajikan halaman 404 yang konsisten dan ramah pengguna ketika rute tidak ditemukan.

---

## 3. Pemantauan Kesehatan Sistem (Healthcheck Endpoint)

Sistem menyediakan endpoint `/api/health` yang dapat dipanggil oleh alat pemantau server (seperti UptimeKuma, BetterStack, atau Docker healthcheck):
- Memeriksa konektivitas kueri ke basis data PostgreSQL (`SELECT 1`).
- Mengembalikan waktu respons latensi dan uptime server dalam format JSON.
- Status HTTP 200 jika sehat, atau 503 jika basis data terputus.
