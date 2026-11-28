import { describe, it, expect } from "vitest";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { detectIdentifier, normalizePhoneNumber } from "@/lib/auth/identifier";
import { signSessionToken, verifySessionToken, type SessionPayload } from "@/lib/auth/session";
import { loginSchema } from "@/lib/auth/schema";

describe("Modul Autentikasi (Auth Core)", () => {
  describe("Password Hashing & Verification (Bcrypt)", () => {
    it("harus mengenkripsi password dan memverifikasinya dengan benar", async () => {
      const plain = "Rahasia123!";
      const hash = await hashPassword(plain);

      expect(hash).not.toBe(plain);
      expect(await verifyPassword(plain, hash)).toBe(true);
      expect(await verifyPassword("PasswordSalah123", hash)).toBe(false);
    });
  });

  describe("Deteksi & Normalisasi Identifier (Flexible Identifier)", () => {
    it("harus menstandarisasi nomor HP awalan 0 menjadi 62", () => {
      expect(normalizePhoneNumber("081234567890")).toBe("6281234567890");
      expect(normalizePhoneNumber("+6281234567890")).toBe("6281234567890");
    });

    it("harus mendeteksi format nomor WhatsApp/HP", () => {
      const res = detectIdentifier("081234567890");
      expect(res.type).toBe("PHONE");
      expect(res.value).toBe("6281234567890");
    });

    it("harus mendeteksi format email", () => {
      const res = detectIdentifier("admin@system.local");
      expect(res.type).toBe("EMAIL");
      expect(res.value).toBe("admin@system.local");
    });

    it("harus mendeteksi format username", () => {
      const res = detectIdentifier("administrator");
      expect(res.type).toBe("USERNAME");
      expect(res.value).toBe("administrator");
    });
  });

  describe("Manajemen Token Sesi (Jose JWT) dengan Role", () => {
    it("harus membuat dan memverifikasi token sesi valid dengan Role", async () => {
      const mockPayload: SessionPayload = {
        userId: "user-123",
        role: "SUPERADMIN",
        username: "budi_santoso",
        phone: "628123456789",
        email: "budi@gmail.com",
        namaLengkap: "Budi Santoso",
      };

      const token = await signSessionToken(mockPayload, 7);
      expect(typeof token).toBe("string");

      const decoded = await verifySessionToken(token);
      expect(decoded).not.toBeNull();
      expect(decoded?.userId).toBe(mockPayload.userId);
      expect(decoded?.role).toBe("SUPERADMIN");
      expect(decoded?.username).toBe(mockPayload.username);
      expect(decoded?.namaLengkap).toBe("Budi Santoso");
    });

    it("harus menolak token yang rusak atau tidak valid", async () => {
      const invalidToken = "token.palsu.rusak";
      const result = await verifySessionToken(invalidToken);
      expect(result).toBeNull();
    });
  });

  describe("Skema Validasi Login (Zod)", () => {
    it("harus meloloskan input valid", () => {
      const res = loginSchema.safeParse({
        identifier: "081234567890",
        password: "securepassword",
        rememberMe: true,
      });
      expect(res.success).toBe(true);
    });

    it("harus menolak password di bawah 6 karakter", () => {
      const res = loginSchema.safeParse({
        identifier: "admin",
        password: "123",
      });
      expect(res.success).toBe(false);
    });
  });
});
