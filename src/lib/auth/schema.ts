import { z } from "zod";

export const loginSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(3, "Nomor WhatsApp, Username, atau Email minimal 3 karakter"),
  password: z
    .string()
    .trim()
    .min(6, "Password minimal 6 karakter"),
  rememberMe: z.boolean().optional().default(false),
});

export type LoginInput = z.infer<typeof loginSchema>;
