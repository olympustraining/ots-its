import { LoginForm } from "@/components/forms/LoginForm";
import { DualBrandLogo } from "@/components/brand/DualBrandLogo";
import { Dumbbell, Activity, HeartPulse, Sparkles, TrendingUp, Award } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Masuk ke Sistem | ITS Integrated Fitness Program × Olympus Training",
  description: "Portal masuk resmi member, coach, dan administrator ITS Integrated Fitness Program",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-brand-navy selection:text-white flex flex-col justify-between">
      {/* Background Decorative Gradient Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-brand-cyan/10 blur-3xl" />
        <div className="absolute bottom-10 -left-40 w-[500px] h-[500px] rounded-full bg-brand-orange/10 blur-3xl" />
      </div>

      {/* Main Grid: Split Screen on Desktop, Centered on Mobile */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex items-center justify-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Sisi Kiri: Showcase Sport Science & Institusi (Tampil di Desktop lg) */}
          <section className="hidden lg:flex lg:col-span-6 xl:col-span-7 flex-col justify-center space-y-8 pr-4">
            <DualBrandLogo size="lg" href="/" />

            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white border border-slate-200 shadow-sm text-slate-700">
                <Sparkles className="w-4 h-4 text-brand-orange" />
                <span>Exercise is Medicine &bull; Kolaborasi Resmi ITS & Olympus</span>
              </div>

              <h1 className="text-4xl xl:text-5xl font-black tracking-tight text-slate-900 leading-tight">
                Transformasi Kebugaran Berbasis{" "}
                <span className="bg-gradient-to-r from-brand-navy via-[#0056B3] to-brand-cyan bg-clip-text text-transparent">
                  Sport Science
                </span>
              </h1>

              <p className="text-base text-slate-600 font-medium leading-relaxed max-w-xl">
                Platform digital pemantauan kebugaran terintegrasi untuk sivitas akademika ITS. Akses rapor kebugaran individual, skor kesiapan harian, serta panduan latihan fungsional presisi.
              </p>
            </div>

            {/* Showcase Card Preview: Terinspirasi Mockup Rapor Kebugaran */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-slate-200/60 max-w-xl space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-bold text-slate-700 tracking-wide uppercase">
                    Preview Rapor Kebugaran Atlet
                  </span>
                </div>
                <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                  Update Berkala 4 Minggu
                </span>
              </div>

              {/* Readiness Score & Metrics Bar */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 text-center space-y-1">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Kesiapan Fisik</span>
                  <p className="text-2xl font-black font-mono text-emerald-600">82%</p>
                  <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 inline-block">
                    Baik Sekali
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 text-center space-y-1">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">VO₂ Max</span>
                  <p className="text-2xl font-black font-mono text-brand-navy">44.8</p>
                  <span className="text-[10px] text-slate-500 font-medium">ml/kg/min</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 text-center space-y-1">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Kekuatan</span>
                  <p className="text-2xl font-black font-mono text-brand-orange">1.68</p>
                  <span className="text-[10px] text-slate-500 font-medium">Skor Relatif</span>
                </div>
              </div>

              {/* 3 Program Pills */}
              <div className="grid grid-cols-3 gap-2.5 pt-1">
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-sky-50 border border-sky-200">
                  <Dumbbell className="w-4 h-4 text-program-strength-DEFAULT shrink-0" />
                  <div className="leading-tight">
                    <p className="text-xs font-bold text-slate-900">FoundFit</p>
                    <p className="text-[10px] text-sky-700 font-semibold">Strength</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-orange-50 border border-orange-200">
                  <Activity className="w-4 h-4 text-program-zumba-DEFAULT shrink-0" />
                  <div className="leading-tight">
                    <p className="text-xs font-bold text-slate-900">Zumba</p>
                    <p className="text-[10px] text-orange-700 font-semibold">Cardio</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
                  <HeartPulse className="w-4 h-4 text-program-yoga-DEFAULT shrink-0" />
                  <div className="leading-tight">
                    <p className="text-xs font-bold text-slate-900">Yoga</p>
                    <p className="text-[10px] text-emerald-700 font-semibold">Mobility</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Sisi Kanan: Kartu Form Login (Gaya Mobile App Modern) */}
          <section className="col-span-1 lg:col-span-6 xl:col-span-5 flex justify-center w-full">
            <div className="w-full max-w-md p-6 sm:p-10 rounded-3xl border border-slate-200/90 bg-white shadow-2xl shadow-slate-200/80 backdrop-blur-sm space-y-6">
              {/* Header Logo untuk Mobile (Layar kecil yang belum menampilkan logo kiri) */}
              <div className="lg:hidden pb-4 border-b border-slate-100 flex justify-center">
                <DualBrandLogo size="md" href="/" />
              </div>

              {/* Komponen Form Masuk */}
              <LoginForm />
            </div>
          </section>

        </div>
      </main>

      {/* Footer Minimalis */}
      <footer className="w-full border-t border-slate-200 bg-white py-4 px-6 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-semibold text-slate-700">
            Kolaborasi Resmi Institut Teknologi Sepuluh Nopember & Olympus Training
          </p>
          <div className="flex items-center gap-4 text-[11px] text-slate-500">
            <span>Exercise is Medicine</span>
            <span>&bull;</span>
            <span>SOP Sistem Digital Olympus</span>
            <span>&bull;</span>
            <span>&copy; {new Date().getFullYear()} OTS-ITS</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
