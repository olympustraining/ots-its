import Image from "next/image";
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
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden bg-slate-50 text-slate-900 selection:bg-brand-navy selection:text-white">
      
      {/* 1. Full-Bleed Athlete Photography Background (Inspirasi RevoFit: frameless atlet langsung di latar belakang, dipadukan ke Clean Light Mode) */}
      <div className="fixed inset-0 -z-20 w-full h-full pointer-events-none">
        <Image
          src="/images/hero/hero-male.webp"
          alt="Athlete ITS Integrated Fitness Program"
          fill
          priority
          className="object-cover object-top sm:object-center filter brightness-[0.96] contrast-[1.03]"
        />
        {/* Light Mode Seamless Fade: Transisi halus dari foto atlet di atas ke kanvas terang solid (slate-50) di bawah */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-slate-50/95 via-50% to-transparent" />
        <div className="absolute inset-0 bg-white/20" />
      </div>

      {/* 2. Top Header (Logo Tanpa Kotak Kerangka) */}
      <header className="w-full px-6 py-5 z-10">
        <div className="max-w-md mx-auto w-full flex items-center justify-between">
          <DualBrandLogo size="md" href="/" variant="light" />
          
          <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-white/80 backdrop-blur-md text-brand-navy border border-slate-200/90 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
            <span>Exercise is Medicine</span>
          </div>
        </div>
      </header>

      {/* 3. Main Content: Frameless Floating Elements (Inspirasi RevoFit: Langsung Teks, Input, dan Tombol Tanpa Kotak Kerangka) */}
      <main className="flex-1 flex flex-col justify-end p-4 sm:p-6 md:p-8 z-10 max-w-md mx-auto w-full pb-6">
        <div className="w-full space-y-5">
          
          {/* Welcome Headline (Persis gaya RevoFit dalam Clean Light Mode) */}
          <div className="space-y-1">
            <p className="text-xs font-bold text-slate-500 tracking-wider uppercase">
              Welcome to
            </p>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-brand-navy leading-tight">
              ITS <span className="bg-gradient-to-r from-brand-navy via-[#003B73] to-[#0284C7] bg-clip-text text-transparent">Fitness Hub</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
              Program kebugaran terintegrasi berbasis sains olahraga kolaborasi ITS &times; Olympus Training.
            </p>
          </div>

          {/* Form Masuk (Langsung menempel di kanvas terang tanpa boks kerangka) */}
          <LoginForm />

        </div>
      </main>

      {/* 4. Minimalist Transparent Footer */}
      <footer className="w-full py-3 px-6 text-center text-[11px] text-slate-500 z-10">
        <p>
          Kolaborasi Resmi Institut Teknologi Sepuluh Nopember &bull; &copy; {new Date().getFullYear()} OTS-ITS
        </p>
      </footer>
    </div>
  );
}
