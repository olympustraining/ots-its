import { LoginForm } from "@/components/forms/LoginForm";
import { DualBrandLogo } from "@/components/brand/DualBrandLogo";
import { Sparkles } from "lucide-react";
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
        <div className="absolute -top-40 -right-40 w-[550px] h-[550px] rounded-full bg-brand-cyan/15 blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-[550px] h-[550px] rounded-full bg-brand-orange/10 blur-3xl" />
      </div>

      {/* Main Content: Focused Centered Login Experience */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 md:p-8">
        <div className="w-full max-w-md space-y-6">
          {/* Logo Header */}
          <div className="flex justify-center pb-1">
            <DualBrandLogo size="md" href="/login" />
          </div>

          {/* Login Card */}
          <div className="w-full p-6 sm:p-9 rounded-[32px] border border-slate-200/90 bg-white shadow-2xl shadow-slate-200/80 backdrop-blur-sm">
            <LoginForm />
          </div>

          {/* Slogan Pill */}
          <div className="flex items-center justify-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold bg-white/80 border border-slate-200 shadow-sm text-slate-600">
              <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
              <span>Exercise is Medicine &bull; ITS Integrated Fitness Program</span>
            </div>
          </div>
        </div>
      </main>

      {/* Minimalist Footer */}
      <footer className="w-full border-t border-slate-200 bg-white py-4 px-6 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-semibold text-slate-700">
            Kolaborasi Resmi Institut Teknologi Sepuluh Nopember & Olympus Training
          </p>
          <div className="flex items-center gap-4 text-[11px] text-slate-500">
            <span>SOP Sistem Digital Olympus</span>
            <span>&bull;</span>
            <span>&copy; {new Date().getFullYear()} OTS-ITS</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
