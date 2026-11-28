# Testing Strategy & Guidelines

Dokumen ini mendefinisikan strategi pengujian otomatis untuk menjamin keandalan, akurasi kalkulasi, dan stabilitas fungsionalitas sistem.

---

## 1. Piramida Pengujian (Testing Pyramid)

```text
       ▲
      / \        E2E Tests (Playwright)
     /   \       -> Pengujian alur otentikasi & transaksi di browser nyata
    /-----\
   /       \     Integration Tests (Vitest + Test DB)
  /         \    -> Pengujian Server Actions & Kueri Database Prisma
 /-----------\
/             \  Unit Tests (Vitest)
/---------------\ -> Pengujian murni fungsi utilitas, formatters, skema Zod
```

---

## 2. Standar Unit Testing (Vitest)

1. **Lokasi Berkas Pengujian**:
   - Seluruh pengujian unit diletakkan di dalam folder `src/__tests__/` dengan akhiran nama berkas `.test.ts` atau `.test.tsx`.
2. **Karakteristik Pengujian yang Baik**:
   - **Fast & Isolated**: Tidak boleh bergantung pada koneksi internet eksternal atau database sungguhan.
   - **Deterministic**: Menghasilkan hasil yang sama setiap kali dijalankan.
3. **Cakupan Wajib**:
   - Fungsi utilitas matematika/kalkulasi (format mata uang, kalkulasi tanggal kedaluwarsa).
   - Validasi skema runtime (Zod parser).
   - Logika enkripsi password dan parser token sesi.

### Contoh Penulisan Unit Test:
```typescript
import { describe, it, expect } from "vitest";
import { formatRupiah } from "@/lib/utils";

describe("formatRupiah", () => {
  it("harus memformat angka menjadi format mata uang Rupiah", () => {
    expect(formatRupiah(100000)).toContain("100.000");
  });
});
```

---

## 3. Menjalankan Pengujian

| Perintah | Deskripsi |
| :--- | :--- |
| `npm run test` | Menjalankan seluruh rangkaian tes satu kali (*single run*). |
| `npm run test:watch` | Menjalankan tes dalam mode interaktif saat proses pengembangan. |
