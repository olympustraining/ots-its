"use server";

import { prisma } from "@/lib/prisma";
import { verifyPassword } from "@/lib/auth/password";
import { detectIdentifier } from "@/lib/auth/identifier";
import { createSession, deleteSession } from "@/lib/auth/session";
import { loginSchema } from "@/lib/auth/schema";
import { logger } from "@/lib/logger";
import { redirect } from "next/navigation";

export type AuthActionResult =
  | { success: true; message?: string }
  | { success: false; error: string };

export async function loginAction(rawInput: unknown): Promise<AuthActionResult> {
  const parsed = loginSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.errors[0]?.message || "Format input tidak valid",
    };
  }

  const { identifier, password, rememberMe } = parsed.data;
  const { type, value } = detectIdentifier(identifier);

  try {
    // 1. Cari user berdasarkan identifier yang terdeteksi
    let user = null;
    if (type === "PHONE") {
      // Cek phone dalam format standard 628... atau 08...
      user = await prisma.user.findFirst({
        where: {
          OR: [
            { phone: value },
            { phone: "0" + value.slice(2) }, // format 08...
          ],
        },
      });
    } else if (type === "EMAIL") {
      user = await prisma.user.findUnique({
        where: { email: value },
      });
    } else {
      user = await prisma.user.findUnique({
        where: { username: value },
      });
    }

    if (!user) {
      logger.warn("Percobaan login gagal: Akun tidak ditemukan", {
        context: "AUTH_LOGIN",
        data: { type, value },
      });
      return {
        success: false,
        error: "Akun tidak terdaftar. Hubungi administrator untuk membuat akun.",
      };
    }

    // 2. Cek status keaktifan user
    if (!user.isActive) {
      logger.warn("Percobaan login ditolak: Akun dinonaktifkan", {
        context: "AUTH_LOGIN",
        data: { userId: user.id },
      });
      return {
        success: false,
        error: "Akun Anda saat ini berstatus non-aktif. Hubungi administrator.",
      };
    }

    // 3. Verifikasi Password
    const isPasswordValid = await verifyPassword(password, user.passwordHash);
    if (!isPasswordValid) {
      logger.warn("Percobaan login gagal: Password salah", {
        context: "AUTH_LOGIN",
        data: { userId: user.id },
      });
      return {
        success: false,
        error: "Kombinasi pengenal dan password salah.",
      };
    }

    // 4. Buat Sesi Cookie Aman
    await createSession(
      {
        userId: user.id,
        username: user.username,
        phone: user.phone,
        email: user.email,
      },
      rememberMe
    );

    // 5. Catat Audit Log
    await prisma.auditLog.create({
      data: {
        userId: user.id,
        action: "USER_LOGIN_SUCCESS",
        details: `Login berhasil via ${type}`,
      },
    });

    logger.info("Pengguna berhasil login", {
      context: "AUTH_LOGIN",
      data: { userId: user.id, username: user.username },
    });

    return { success: true };
  } catch (error) {
    logger.error("Terjadi error internal saat memproses login", {
      context: "AUTH_LOGIN",
      error,
    });
    return {
      success: false,
      error: "Terjadi gangguan sistem saat login. Silakan coba kembali.",
    };
  }
}

export async function logoutAction(): Promise<void> {
  try {
    await deleteSession();
  } catch (error) {
    logger.error("Gagal menghapus sesi saat logout", {
      context: "AUTH_LOGOUT",
      error,
    });
  }
  redirect("/login");
}
