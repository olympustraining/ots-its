import { LoginForm } from "@/components/forms/LoginForm";
import { Activity, ShieldCheck, HeartPulse, Dumbbell, Sparkles } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Masuk ke Sistem | ITS Integrated Fitness Program × Olympus Training",
  description: "Portal masuk resmi member, coach, dan administrator ITS Integrated Fitness Program",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 text-slate-900 selection:bg-brand-navy selection:text-white">
      {/* Background Decorative Gradient Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-brand-cyan/10 blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-96 h-96 rounded-full bg-brand-orange/10 blur-3xl" />
      </div>

      {/* Top Header Bar */}
      <header className="w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md px-6 py-3.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* Dual Brand Header */}
          <div className="flex items-center gap-3">
            {/* ITS Badge */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-navy flex items-center justify-center text-white font-black text-xs tracking-tighter">
                ITS
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold text-brand-navy leading-none">INSTITUT TEKNOLOGI</p>
                <p className="text-[10px] text-slate-500 font-medium">SEPULUH NOPEMBER</p>
              </div>
            </div>

            <div className="h-6 w-px bg-slate-200" />

            {/* Olympus Training Badge */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-orange flex items-center justify-center text-white">
                <HeartPulse className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-xs font-black tracking-tight text-slate-900 leading-none">
                  OLYMPUS <span className="text-brand-orange">TRAINING</span>
                </p>
                <p className="text-[10px] text-slate-500 font-semibold tracking-wider">SPORT SCIENCE</p>
              </div>
            </div>
          </div>

          {/* Slogan Pill */}
          <div className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-800 border border-sky-200">
            <Sparkles className="w-3.5 h-3.5 text-brand-cyan" />
            Exercise is Medicine
          </div>
        </div>
      </header>

      {/* Center Main Content */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 md:p-8">
        <div className="w-full max-w-md space-y-6">
          {/* Program Announcement Card */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-navy text-white shadow-sm mb-1">
              <Activity className="w-3.5 h-3.5 text-brand-cyan" />
              ITS Integrated Fitness Program
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Selamat Datang Kembali
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xs mx-auto">
              Silakan masuk untuk mengakses rapor kebugaran, jadwal kelas, dan evaluasi latihan Anda.
            </p>
          </div>

          {/* White Card Container */}
          <div className="p-6 sm:p-8 rounded-2xl border border-slate-200/90 bg-white shadow-xl shadow-slate-200/60 backdrop-blur-sm">
            <LoginForm />
          </div>

          {/* Feature Badges Showcase */}
          <div className="grid grid-cols-3 gap-2 pt-2">
            <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-center space-y-1">
              <Dumbbell className="w-4 h-4 text-program-strength-DEFAULT mx-auto" />
              <p className="text-[10px] font-bold text-slate-800">FoundFit</p>
              <p className="text-[9px] text-slate-500">Strength</p>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-center space-y-1">
              <Activity className="w-4 h-4 text-program-zumba-DEFAULT mx-auto" />
              <p className="text-[10px] font-bold text-slate-800">Zumba</p>
              <p className="text-[9px] text-slate-500">Cardio</p>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-center space-y-1">
              <HeartPulse className="w-4 h-4 text-program-yoga-DEFAULT mx-auto" />
              <p className="text-[10px] font-bold text-slate-800">Yoga</p>
              <p className="text-[9px] text-slate-500">Mobility</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200 bg-white py-4 px-6 text-center text-xs text-slate-500 space-y-1">
        <p className="font-medium text-slate-700">
          Kolaborasi Resmi Institut Teknologi Sepuluh Nopember & Olympus Training
        </p>
        <p className="text-[11px] text-slate-400">
          Build Strength &bull; Improve Endurance &bull; Enhance Mobility &bull; &copy; {new Date().getFullYear()} OTS-ITS Platform
        </p>
      </footer>
    </div>
  );
}
