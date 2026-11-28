import { LoginForm } from "@/components/forms/LoginForm";
import { ShieldCheck } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Masuk ke Sistem | Olympus System",
  description: "Portal masuk aman untuk seluruh pengguna sistem",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-gradient-to-b from-zinc-950 via-zinc-900 to-black text-white">
      <div className="w-full max-w-md space-y-6">
        {/* Header Logo & Title */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-2">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Olympus Training System
          </h1>
          <p className="text-xs text-zinc-400">
            Masuk dengan Nomor WhatsApp, Username, atau Email Anda
          </p>
        </div>

        {/* Card Form */}
        <div className="p-6 md:p-8 rounded-2xl border border-zinc-800 bg-zinc-900/60 backdrop-blur-xl shadow-2xl">
          <LoginForm />
        </div>

        {/* Footer info */}
        <p className="text-center text-[11px] text-zinc-500">
          Dilindungi enkripsi sesi aman &copy; {new Date().getFullYear()} Olympus Training System
        </p>
      </div>
    </div>
  );
}
