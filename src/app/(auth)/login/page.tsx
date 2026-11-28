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
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden bg-slate-950 text-white selection:bg-cyan-500 selection:text-slate-950">
      
      {/* 1. Full-Bleed Athlete Photography Background (Inspirasi RevoFit: atlet langsung mengisi layar tanpa bingkai kotak) */}
      <div className="fixed inset-0 -z-20 w-full h-full pointer-events-none">
        <Image
          src="/images/hero/hero-male.webp"
          alt="Athlete ITS Integrated Fitness Program"
          fill
          priority
          className="object-cover object-top sm:object-center filter brightness-[0.75] contrast-[1.08]"
        />
        {/* Cinematic Gradient Vignette: Memudar dari transparan di atas ke gelap solid di bawah untuk kenyamanan baca formulir */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 via-55% to-transparent" />
        <div className="absolute inset-0 bg-slate-950/20" />
      </div>

      {/* 2. Top Header (Logo Tanpa Kotak) */}
      <header className="w-full px-6 py-5 z-10">
        <div className="max-w-md mx-auto w-full flex items-center justify-between">
          <DualBrandLogo size="md" href="/" variant="dark" />
          
          <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-white/10 backdrop-blur-md text-white border border-white/20">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Exercise is Medicine</span>
          </div>
        </div>
      </header>

      {/* 3. Main Content: Frameless Floating Elements (Inspirasi RevoFit: Langsung Teks, Input, dan Tombol Tanpa Kotak Kerangka) */}
      <main className="flex-1 flex flex-col justify-end p-4 sm:p-6 md:p-8 z-10 max-w-md mx-auto w-full pb-6">
        <div className="w-full space-y-5">
          
          {/* Welcome Headline (Persis gaya RevoFit) */}
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-400 tracking-wider uppercase">
              Welcome to
            </p>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white leading-tight">
              ITS <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">Fitness Hub</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed">
              Program kebugaran terintegrasi berbasis sains olahraga kolaborasi ITS &times; Olympus Training.
            </p>
          </div>

          {/* Form Masuk (Langsung menempel di latar tanpa boks kerangka) */}
          <LoginForm />

        </div>
      </main>

      {/* 4. Minimalist Transparent Footer */}
      <footer className="w-full py-3 px-6 text-center text-[11px] text-slate-400 z-10 drop-shadow-sm">
        <p>
          Kolaborasi Resmi Institut Teknologi Sepuluh Nopember &bull; &copy; {new Date().getFullYear()} OTS-ITS
        </p>
      </footer>
    </div>
  );
}
