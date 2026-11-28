import Link from "next/link";
import { Activity, HeartPulse, Dumbbell, ArrowRight, ShieldCheck, Sparkles, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ITS Integrated Fitness Program × Olympus Training",
  description: "Program kebugaran terintegrasi berbasis sport science kolaborasi ITS dan Olympus Training",
};

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 text-slate-900 selection:bg-brand-navy selection:text-white">
      {/* Background Decorative Gradient Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-brand-cyan/10 blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-96 h-96 rounded-full bg-brand-orange/10 blur-3xl" />
      </div>

      {/* Navigation Header */}
      <header className="w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md px-6 py-4 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* Dual Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-brand-navy flex items-center justify-center text-white font-black text-sm tracking-tighter shadow-sm">
                ITS
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold text-brand-navy leading-none">INSTITUT TEKNOLOGI</p>
                <p className="text-[10px] text-slate-500 font-medium">SEPULUH NOPEMBER</p>
              </div>
            </div>

            <div className="h-6 w-px bg-slate-200" />

            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-brand-orange flex items-center justify-center text-white shadow-sm">
                <HeartPulse className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="text-xs font-black tracking-tight text-slate-900 leading-none">
                  OLYMPUS <span className="text-brand-orange">TRAINING</span>
                </p>
                <p className="text-[10px] text-slate-500 font-semibold tracking-wider">SPORT SCIENCE</p>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-navy hover:bg-[#003B73] text-white text-xs sm:text-sm font-semibold shadow-md shadow-brand-navy/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Masuk Portal</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-5xl mx-auto px-6 py-12 md:py-16 text-center space-y-8 flex flex-col items-center justify-center">
        {/* Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-white border border-slate-200 shadow-sm text-slate-700">
          <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
          <span>Kolaborasi Resmi: ITS Fitness Center &times; Olympus Training</span>
        </div>

        {/* Hero Title */}
        <div className="space-y-4 max-w-3xl">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
            ITS Integrated <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-brand-navy via-[#0056B3] to-brand-cyan bg-clip-text text-transparent">
              Fitness Program
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto font-medium">
            Program kebugaran terintegrasi berbasis <em>Sport Science</em> yang menggabungkan latihan kekuatan, kardio, mobilitas, rapor kebugaran berkala, dan panduan nutrisi individual.
          </p>
        </div>

        {/* 4 Core Pillars Slogan */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm font-semibold text-slate-700">
          <span className="px-3 py-1 rounded-lg bg-sky-50 text-sky-800 border border-sky-200">
            💪 Lebih Bugar
          </span>
          <span className="px-3 py-1 rounded-lg bg-orange-50 text-orange-800 border border-orange-200">
            ⚡ Lebih Produktif
          </span>
          <span className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
            🧘 Lebih Seimbang
          </span>
          <span className="px-3 py-1 rounded-lg bg-blue-50 text-blue-800 border border-blue-200">
            🌱 Lebih Sehat
          </span>
        </div>

        {/* CTA Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
          <Link
            href="/login"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-brand-navy hover:bg-[#003B73] text-white font-bold text-sm shadow-xl shadow-brand-navy/20 transition-all hover:scale-105 active:scale-95"
          >
            <span>Masuk ke Akun Saya</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <div className="inline-flex items-center gap-2 text-xs text-slate-500 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Akses Terenkripsi & Aman
          </div>
        </div>

        {/* Tri-Pillar Program Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-8 w-full text-left">
          {/* Card 1: FoundFit Strength */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-3">
            <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-program-strength-DEFAULT">
              <Dumbbell className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-lg">FoundFit Strength</h3>
              <p className="text-xs font-semibold text-program-strength-text uppercase tracking-wider">Kekuatan Fungsional</p>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Latihan beban terstruktur untuk memperkuat otot, membentuk postur ideal, dan meningkatkan metabolisme tubuh.
            </p>
          </div>

          {/* Card 2: Zumba Cardio */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-3">
            <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-program-zumba-DEFAULT">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-lg">Zumba</h3>
              <p className="text-xs font-semibold text-program-zumba-text uppercase tracking-wider">Kardio Energik</p>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Latihan kardiorespirasi yang seru dan ritmis untuk meningkatkan kapasitas paru-jantung dan membakar kalori efektif.
            </p>
          </div>

          {/* Card 3: Yoga Mobility */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-program-yoga-DEFAULT">
              <HeartPulse className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-lg">Yoga</h3>
              <p className="text-xs font-semibold text-program-yoga-text uppercase tracking-wider">Mobilitas & Fleksibilitas</p>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Latihan peregangan, kelenturan sendi, dan pernapasan untuk pemulihan optimal dan pencegahan cedera.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200 bg-white py-6 px-6 text-center text-xs text-slate-500 space-y-2">
        <p className="font-bold text-slate-800">
          Exercise is Medicine &bull; ITS Integrated Fitness Program
        </p>
        <p className="text-[11px] text-slate-500">
          Kolaborasi Institut Teknologi Sepuluh Nopember &times; Olympus Training &bull; &copy; {new Date().getFullYear()} OTS-ITS Platform
        </p>
      </footer>
    </div>
  );
}
