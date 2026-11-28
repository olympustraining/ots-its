# Engineering Standards & Coding Guidelines

Dokumen ini mengatur standar penulisan kode, konvensi penamaan, dan disiplin rekayasa perangkat lunak untuk memastikan basis kode tetap bersih, mudah dirawat, dan minim bug.

---

## 1. Disiplin TypeScript (Strict Mode)

1. **Dilarang Menggunakan `any`**:
   - Penggunaan tipe data `any` dilarang keras.
   - Jika tipe data belum diketahui secara pasti, gunakan `unknown` dan lakukan *type narrowing* atau validasi skema runtime (Zod).

2. **Definisi Interface & Type**:
   - Gunakan `type` untuk definisi props komponen dan union types.
   - Gunakan `interface` untuk definisi struktur objek data yang dapat di-extend.
   - File tipe global wajib diletakkan di `src/types/`.

3. **Return Type Eksplisit pada Server Actions & Utils**:
   - Semua fungsi utilitas publik dan Server Actions harus mendefinisikan tipe kembalian (*return type*) secara eksplisit:
   ```typescript
   export type ActionResult<T = void> = 
     | { success: true; data: T; message?: string }
     | { success: false; error: string; code?: string };
   ```

---

## 2. Konvensi Penamaan (Naming Conventions)

| Kategori | Konvensi | Contoh |
| :--- | :--- | :--- |
| **Folder Komponen** | `kebab-case` | `src/components/user-card/` |
| **File Komponen React** | `PascalCase.tsx` | `DataTable.tsx`, `ConfirmDialog.tsx` |
| **File Non-Komponen / Utility** | `kebab-case.ts` | `format-currency.ts`, `auth-guard.ts` |
| **Server Action Files** | `domain.actions.ts` | `auth.actions.ts`, `user.actions.ts` |
| **Variable & Function** | `camelCase` | `calculateTotal()`, `currentUserId` |
| **Konstanta Global / Enum** | `UPPER_SNAKE_CASE` | `MAX_UPLOAD_SIZE`, `DEFAULT_PAGE_SIZE` |
| **Tabel Database (Prisma)** | `PascalCase` | `User`, `AuditLog`, `Session` |
| **Kolom Database (Prisma)** | `camelCase` (di code) $\rightarrow$ `snake_case` (di DB) | `phoneNumber @map("phone_number")` |

---

## 3. Aturan Struktur Komponen React (Server vs Client)

1. **Default ke Server Components**:
   - Buat semua komponen sebagai Server Component secara default (tanpa `"use client"`).
   - Gunakan `"use client"` **hanya** pada komponen yang membutuhkan:
     - State reaktif (`useState`, `useReducer`).
     - Efek sisi client (`useEffect`, `useLayoutEffect`).
     - Event listener browser (`onClick`, `onChange`, `onSubmit`).
     - Interaksi API browser langsung.

2. **Pola Pemisahan Komponen**:
   - Taruh data fetching di Server Component (Parent), lalu oper datanya sebagai props ke Client Component interaktif (Child).

```tsx
// 1. Parent (Server Component) -> Mengambil data langsung dari DB
export default async function DataPage() {
  const items = await prisma.item.findMany();
  return <DataTableClient initialItems={items} />;
}

// 2. Child (Client Component) -> Menangani interaksi & filter
"use client";
export function DataTableClient({ initialItems }: { initialItems: Item[] }) {
  const [filter, setFilter] = useState("");
  // render table & filter
}
```

---

## 4. Validasi Data & Penanganan Error (*Error Handling*)

1. **Validasi Formulir dengan Zod**:
   - Setiap mutasi data wajib divalidasi dengan Zod schema di sisi server (Server Action) sebelum kueri dieksekusi.

2. **Pola Try-Catch Bersih**:
   - Tangkap error secara elegan, jangan biarkan error internal database bocor ke antarmuka pengguna.
   - Selalu kembalikan respon terstruktur:

```typescript
export async function executeAction(payload: unknown): Promise<ActionResult> {
  const parseResult = payloadSchema.safeParse(payload);
  if (!parseResult.success) {
    return { success: false, error: parseResult.error.errors[0].message };
  }

  try {
    // Logika mutasi database
    return { success: true, message: "Operasi berhasil" };
  } catch (error) {
    console.error("[ACTION_ERROR]:", error);
    return { success: false, error: "Terjadi kesalahan internal pada server." };
  }
}
```

---

## 5. Standar Pesan Komit Git (*Conventional Commits*)

Gunakan format standar berikut untuk setiap riwayat perubahan:
- `feat: <deskripsi>`: Fitur baru.
- `fix: <deskripsi>`: Perbaikan bug.
- `refactor: <deskripsi>`: Perubahan struktur kode tanpa mengubah fungsi.
- `style: <deskripsi>`: Perubahan styling UI / layout.
- `docs: <deskripsi>`: Dokumentasi atau panduan `.agents/`.
