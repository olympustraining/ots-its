import { getSession } from "@/lib/auth/session";
import { logoutAction } from "@/server/actions/auth.actions";
import { LogOut, UserCircle2, CheckCircle2, ShieldAlert } from "lucide-react";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await getSession();

  return (
    <main className="min-h-screen bg-zinc-950 text-white p-6 md:p-12">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header bar */}
        <header className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-zinc-800 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-2">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Sesi Terautentikasi Aktif
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Dashboard Operasional
            </h1>
            <p className="text-sm text-zinc-400">
              Selamat datang kembali, <span className="text-white font-medium">{session?.username || "Pengguna"}</span>!
            </p>
          </div>

          <form action={logoutAction}>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-800 hover:bg-rose-500/20 hover:text-rose-400 hover:border-rose-500/30 text-zinc-300 text-sm font-medium transition-all border border-zinc-700"
            >
              <LogOut className="w-4 h-4" />
              Keluar (Logout)
            </button>
          </form>
        </header>

        {/* Session Card Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/60 backdrop-blur-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-300">
                <UserCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Profil Sesi Aktif</h3>
                <p className="text-xs text-zinc-400">Data sesi terenkripsi (Jose JWT)</p>
              </div>
            </div>

            <div className="space-y-2 text-sm pt-2 border-t border-zinc-800/80">
              <div className="flex justify-between py-1">
                <span className="text-zinc-500">User ID:</span>
                <span className="font-mono text-xs text-zinc-300">{session?.userId}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-zinc-500">Username:</span>
                <span className="text-white font-medium">{session?.username || "-"}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-zinc-500">WhatsApp/HP:</span>
                <span className="text-white font-medium">{session?.phone || "-"}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-zinc-500">Email:</span>
                <span className="text-white font-medium">{session?.email || "-"}</span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/60 backdrop-blur-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Proteksi Middleware</h3>
                <p className="text-xs text-zinc-400">Status keamanan rute terproteksi</p>
              </div>
            </div>

            <p className="text-sm text-zinc-400 leading-relaxed pt-2 border-t border-zinc-800/80">
              Halaman ini berada di bawah rute terproteksi <code className="text-emerald-400 font-mono text-xs">/dashboard/*</code>. Next.js Middleware secara otomatis memblokir siapa saja yang belum memiliki token sesi valid.
            </p>

            <div className="pt-2">
              <Link
                href="/"
                className="text-xs text-emerald-400 hover:text-emerald-300 transition-colors underline underline-offset-4"
              >
                &larr; Kembali ke Beranda Sistem
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
