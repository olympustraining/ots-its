import { Layers, Database, ShieldCheck, Palette, FileCode2 } from "lucide-react";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 md:p-24 bg-gradient-to-b from-zinc-950 via-zinc-900 to-black text-white">
      <div className="z-10 max-w-4xl w-full text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <ShieldCheck className="w-3.5 h-3.5" />
          Arsitektur & Fondasi Sistem Siap
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
          Web System Platform
        </h1>

        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto">
          Fondasi Next.js 15, Prisma ORM, PostgreSQL, dan Tailwind CSS telah terpasang dengan standar rekayasa perangkat lunak yang bersih.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 text-left">
          <div className="p-5 rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm space-y-2">
            <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-200">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-white">Next.js 15 App Router</h3>
            <p className="text-sm text-zinc-400">
              React 19 dengan dukungan Server Components dan Server Actions terverifikasi.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm space-y-2">
            <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-200">
              <Database className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-white">PostgreSQL & Prisma</h3>
            <p className="text-sm text-zinc-400">
              Skema type-safe dengan dukungan login fleksibel (WhatsApp/HP, Username, Email).
            </p>
          </div>

          <div className="p-5 rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm space-y-2">
            <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-200">
              <Palette className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-white">Tailwind & shadcn/ui</h3>
            <p className="text-sm text-zinc-400">
              Desain modern, dark mode bawaan, dan tata letak responsif multi-device.
            </p>
          </div>
        </div>

        <div className="pt-8 text-xs text-zinc-500 flex items-center justify-center gap-2">
          <FileCode2 className="w-4 h-4" />
          Lihat dokumentasi tata kelola di folder <code className="text-zinc-400 font-mono">.agents/</code>
        </div>
      </div>
    </main>
  );
}
