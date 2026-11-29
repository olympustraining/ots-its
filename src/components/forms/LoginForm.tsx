"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginAction } from "@/server/actions/auth.actions";
import { Loader2, Lock, User, Eye, EyeOff, AlertCircle, ArrowRight, HelpCircle, X } from "lucide-react";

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
        identifier: identifier.trim(),
        password: password.trim(),
        rememberMe,
      });

      if (!result.success) {
        setErrorMessage(result.error);
        setLoading(false);
        return;
      }

      // Role-Based Redirect: Member ke Portal Member, Staff ke Dashboard
      if (result.role === "MEMBER") {
        router.push("/member");
      } else {
        router.push("/dashboard");
      }
      router.refresh();
    } catch {
      setErrorMessage("Terjadi gangguan koneksi. Silakan periksa jaringan Anda.");
      setLoading(false);
    }
  }

  return (
    <div className="w-full space-y-2.5">
      <form onSubmit={handleSubmit} className="space-y-2.5">
        {errorMessage && (
          <div className="flex items-start gap-2.5 p-2.5 text-xs rounded-xl bg-rose-50 border border-rose-200 text-rose-700 animate-in fade-in">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
            <span className="font-medium text-xs leading-snug">{errorMessage}</span>
          </div>
        )}

        {/* Input Identifier */}
        <div className="space-y-1">
          <label className="text-[11px] font-medium text-slate-700">
            Nomor WhatsApp, Username, atau Email
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <User className="w-3.5 h-3.5" />
            </div>
            <input
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="081234567890 atau username"
              className="w-full pl-9 pr-3.5 py-2.5 bg-white/95 hover:bg-white focus:bg-white border border-slate-300 focus:border-brand-navy rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-navy/10 transition-all shadow-xs"
            />
          </div>
        </div>

        {/* Input Password */}
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-medium text-slate-700">
              Kata Sandi
            </label>
            <button
              type="button"
              onClick={() => setShowHelpModal(true)}
              className="text-[11px] font-medium text-brand-navy hover:underline transition-colors"
            >
              Lupa sandi?
            </button>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Lock className="w-3.5 h-3.5" />
            </div>
            <input
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan kata sandi"
              className="w-full pl-9 pr-9 py-2.5 bg-white/95 hover:bg-white focus:bg-white border border-slate-300 focus:border-brand-navy rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-navy/10 transition-all shadow-xs"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
              aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
            >
              {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Checkbox Remember Me */}
        <div className="flex items-center justify-between text-xs pt-0">
          <label className="flex items-center gap-1.5 text-slate-600 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-3.5 h-3.5 rounded border-slate-300 text-brand-navy focus:ring-brand-navy/20 accent-[#012A60]"
            />
            <span className="text-[11px] text-slate-600">Ingat saya 30 hari</span>
          </label>
        </div>

        {/* Minimalist Solid CTA Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 px-4 rounded-xl bg-[#012A60] hover:bg-[#003B73] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-xs hover:shadow active:scale-[0.99] mt-1 group"
        >
          {loading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Memverifikasi Akun...</span>
            </>
          ) : (
            <>
              <span>Masuk ke Sistem</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </>
          )}
        </button>
      </form>

      {/* Footer Minimalist Link */}
      <div className="pt-1.5 text-center text-xs text-slate-500">
        <span>Belum terdaftar? </span>
        <button
          type="button"
          onClick={() => setShowHelpModal(true)}
          className="font-bold text-brand-navy hover:underline transition-colors"
        >
          Hubungi Front Desk
        </button>
      </div>

      {/* Modal Bantuan */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full border border-slate-200 shadow-2xl space-y-4 text-slate-900">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2 font-bold text-sm text-brand-navy">
                <HelpCircle className="w-4 h-4 text-brand-navy" />
                <span>Bantuan Akses Akun</span>
              </div>
              <button
                type="button"
                onClick={() => setShowHelpModal(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs text-slate-600 leading-relaxed">
              <p>
                Sistem keanggotaan <strong>ITS Integrated Fitness Program</strong> terhubung langsung dengan sistem keolahragaan kampus.
              </p>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <p className="font-bold text-slate-900">Layanan Front Desk & Coach:</p>
                <p>📍 Gedung ITS Fitness Center, Kampus Sukolilo Surabaya</p>
                <p>📞 WhatsApp Admin: <strong>0812-3456-7890</strong></p>
                <p>⏰ Jam Operasional: 07.00 - 18.00 WIB</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowHelpModal(false)}
              className="w-full py-2.5 rounded-xl bg-[#012A60] hover:bg-[#003B73] text-white text-xs font-semibold transition-all"
            >
              Mengerti & Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
