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

      // Berhasil login
      router.push("/dashboard");
      router.refresh();
    } catch {
      setErrorMessage("Terjadi gangguan koneksi. Silakan periksa jaringan Anda.");
      setLoading(false);
    }
  }

  return (
    <div className="w-full space-y-6">
      {/* Greeting Header inside Form */}
      <div className="text-center sm:text-left space-y-1.5">
        <h2 className="text-2xl font-black tracking-tight text-slate-900">
          Selamat Datang!
        </h2>
        <p className="text-xs sm:text-sm text-slate-500">
          Masukkan pengenal akun latihan Anda untuk melanjutkan.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {errorMessage && (
          <div className="flex items-start gap-3 p-3.5 text-sm rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 animate-in fade-in">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-500" />
            <span className="font-medium text-xs leading-relaxed">{errorMessage}</span>
          </div>
        )}

        {/* Input Identifier */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 tracking-wide flex items-center justify-between">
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
              className="w-full pl-11 pr-4 py-3.5 bg-slate-50/80 hover:bg-slate-50 focus:bg-white border border-slate-200 focus:border-brand-navy rounded-2xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-brand-navy/10 transition-all shadow-inner"
            />
          </div>
        </div>

        {/* Input Password */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700 tracking-wide">
              Kata Sandi (Password)
            </label>
            <button
              type="button"
              onClick={() => setShowHelpModal(true)}
              className="text-[11px] font-semibold text-brand-navy hover:text-brand-orange transition-colors"
            >
              Lupa Kata Sandi?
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
              placeholder="Masukkan kata sandi akun"
              className="w-full pl-11 pr-11 py-3.5 bg-slate-50/80 hover:bg-slate-50 focus:bg-white border border-slate-200 focus:border-brand-navy rounded-2xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-brand-navy/10 transition-all shadow-inner"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
              aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Checkbox Remember Me */}
        <div className="flex items-center justify-between text-xs pt-1">
          <label className="flex items-center gap-2.5 text-slate-600 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded-md border-slate-300 text-brand-navy focus:ring-brand-navy/20 accent-[#012A60]"
            />
            <span className="font-medium text-slate-700">Ingat sesi saya selama 30 hari</span>
          </label>
        </div>

        {/* Tombol Masuk Hero CTA */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-brand-navy via-[#003B73] to-[#0284C7] hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm tracking-wide transition-all flex items-center justify-center gap-2.5 shadow-xl shadow-brand-navy/25 hover:shadow-brand-navy/35 hover:scale-[1.01] active:scale-[0.99] mt-3 group"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-white" />
              <span>Memverifikasi Akun...</span>
            </>
          ) : (
            <>
              <span>Masuk ke Sistem</span>
              <ArrowRight className="w-4 h-4 text-white/90 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>

      {/* Community / Athletic Endorsement Badge */}
      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-2">
          {/* Stacked Mini Avatars */}
          <div className="flex -space-x-2 overflow-hidden">
            <div className="inline-block h-6 w-6 rounded-full ring-2 ring-white bg-brand-navy text-white text-[9px] font-black flex items-center justify-center">
              IT
            </div>
            <div className="inline-block h-6 w-6 rounded-full ring-2 ring-white bg-brand-orange text-white text-[9px] font-black flex items-center justify-center">
              OT
            </div>
            <div className="inline-block h-6 w-6 rounded-full ring-2 ring-white bg-emerald-600 text-white text-[9px] font-black flex items-center justify-center">
              FC
            </div>
          </div>
          <span className="text-[11px] font-semibold text-slate-600">
            Sivitas & Atlet ITS
          </span>
        </div>

        <div className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
          <ShieldCheck className="w-3 h-3 text-emerald-600" />
          Enkripsi Jose JWT
        </div>
      </div>

      {/* Catatan Registrasi */}
      <div className="text-center text-xs text-slate-500 space-y-1">
        <p>
          Belum terdaftar sebagai Member atau Atlet?
        </p>
        <p className="font-semibold text-brand-navy hover:text-brand-orange cursor-pointer transition-colors" onClick={() => setShowHelpModal(true)}>
          Daftar melalui Front Desk ITS Fitness Center &rarr;
        </p>
      </div>

      {/* Modal Bantuan Pemulihan Kata Sandi / Registrasi */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2 text-brand-navy font-bold text-sm">
                <HelpCircle className="w-4 h-4 text-brand-orange" />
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
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <p className="font-bold text-slate-900">Layanan Front Desk & Coach:</p>
                <p>📍 Gedung ITS Fitness Center, Kampus Sukolilo Surabaya</p>
                <p>📞 WhatsApp Admin: <strong>0812-3456-7890</strong></p>
                <p>⏰ Jam Operasional: 07.00 - 18.00 WIB</p>
              </div>
              <p className="text-[11px] text-slate-500">
                Untuk reset kata sandi, verifikasi nomor WhatsApp terdaftar Anda akan dilakukan oleh admin operasional.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowHelpModal(false)}
              className="w-full py-2.5 rounded-xl bg-brand-navy text-white text-xs font-semibold hover:bg-brand-navy-light transition-all"
            >
              Mengerti & Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
