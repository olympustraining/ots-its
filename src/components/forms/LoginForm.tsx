"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginAction } from "@/server/actions/auth.actions";
import { Loader2, Lock, User, Eye, EyeOff, AlertCircle, ArrowRight, HelpCircle, X, ShieldCheck } from "lucide-react";

export function LoginForm() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showHelpModal, setShowHelpModal] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);
    setLoading(true);

    try {
      const result = await loginAction({
        identifier,
        password,
        rememberMe,
      });

      if (!result.success) {
        setErrorMessage(result.error);
        setLoading(false);
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setErrorMessage("Terjadi gangguan koneksi. Silakan periksa jaringan Anda.");
      setLoading(false);
    }
  }

  return (
    <div className="w-full space-y-4">
      <form onSubmit={handleSubmit} className="space-y-3.5">
        {errorMessage && (
          <div className="flex items-start gap-3 p-3.5 text-sm rounded-2xl bg-rose-500/20 border border-rose-500/40 text-rose-200 animate-in fade-in backdrop-blur-md">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-400" />
            <span className="font-medium text-xs leading-relaxed">{errorMessage}</span>
          </div>
        )}

        {/* Input Identifier */}
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
            <span>Nomor WhatsApp / Username / Email</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
              <User className="w-4 h-4" />
            </div>
            <input
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="081234567890 atau username"
              className="w-full pl-11 pr-4 py-3.5 bg-slate-900/75 hover:bg-slate-900/90 focus:bg-slate-950 border border-white/15 focus:border-cyan-400 rounded-2xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-cyan-400/15 transition-all shadow-inner backdrop-blur-md"
            />
          </div>
        </div>

        {/* Input Password */}
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
              Kata Sandi (Password)
            </label>
            <button
              type="button"
              onClick={() => setShowHelpModal(true)}
              className="text-[11px] font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              Lupa Sandi?
            </button>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
              <Lock className="w-4 h-4" />
            </div>
            <input
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan kata sandi"
              className="w-full pl-11 pr-11 py-3.5 bg-slate-900/75 hover:bg-slate-900/90 focus:bg-slate-950 border border-white/15 focus:border-cyan-400 rounded-2xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-cyan-400/15 transition-all shadow-inner backdrop-blur-md"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-white transition-colors"
              aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Checkbox Remember Me */}
        <div className="flex items-center justify-between text-xs pt-0.5">
          <label className="flex items-center gap-2 text-slate-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded-md border-white/20 bg-slate-900 text-cyan-500 focus:ring-cyan-400/20 accent-[#0284C7]"
            />
            <span className="font-medium text-slate-300">Ingat saya 30 hari</span>
          </label>
        </div>

        {/* Hero CTA Button (Inspirasi RevoFit: Full-width pill dengan tombol panah bulat di kanan) */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#0284C7] via-[#0056B3] to-[#012A60] hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm tracking-wide transition-all flex items-center justify-between shadow-2xl hover:scale-[1.01] active:scale-[0.99] mt-2 group border border-white/20"
        >
          <span>{loading ? "Memverifikasi Akun..." : "Masuk ke Sistem"}</span>
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:translate-x-0.5 transition-transform">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
          </div>
        </button>
      </form>

      {/* Footer Info */}
      <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400 border-t border-white/10">
        <span className="cursor-pointer hover:text-white transition-colors" onClick={() => setShowHelpModal(true)}>
          Belum terdaftar? <strong className="text-cyan-400">Hubungi Front Desk</strong>
        </span>
        <div className="inline-flex items-center gap-1 text-emerald-400">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Jose JWT</span>
        </div>
      </div>

      {/* Modal Bantuan */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
          <div className="bg-slate-900 rounded-3xl p-6 max-w-sm w-full border border-white/20 shadow-2xl space-y-4 text-white">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <div className="flex items-center gap-2 font-bold text-sm text-cyan-400">
                <HelpCircle className="w-4 h-4" />
                <span>Bantuan Akses Akun</span>
              </div>
              <button
                type="button"
                onClick={() => setShowHelpModal(false)}
                className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
              <p>
                Sistem keanggotaan <strong>ITS Integrated Fitness Program</strong> terhubung langsung dengan sistem keolahragaan kampus.
              </p>
              <div className="p-3 rounded-2xl bg-slate-950/80 border border-white/10 space-y-1">
                <p className="font-bold text-white">Layanan Front Desk & Coach:</p>
                <p>📍 Gedung ITS Fitness Center, Kampus Sukolilo Surabaya</p>
                <p>📞 WhatsApp Admin: <strong>0812-3456-7890</strong></p>
                <p>⏰ Jam Operasional: 07.00 - 18.00 WIB</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowHelpModal(false)}
              className="w-full py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold transition-all"
            >
              Mengerti & Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
