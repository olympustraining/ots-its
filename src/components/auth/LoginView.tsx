"use client";

import { useState } from "react";
import Image from "next/image";
import { LoginForm } from "@/components/forms/LoginForm";
import { DualBrandLogo } from "@/components/brand/DualBrandLogo";
import { Sparkles, Dumbbell, Activity, ShieldCheck } from "lucide-react";

export function LoginView() {
  const [athleteGender, setAthleteGender] = useState<"male" | "female">("male");
  const athleteImage = athleteGender === "male" ? "/images/hero/hero-male.webp" : "/images/hero/hero-female.webp";

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden selection:bg-brand-navy selection:text-white">
      
      {/* ========================================================================= */}
      {/* 1. FULL GAMBAR BACKGROUND (Menyeluruh 100vw x 100vh di Desktop & Mobile)  */}
      {/* ========================================================================= */}
      <div className="fixed inset-0 w-full h-full -z-10 select-none overflow-hidden">
        <Image
          src={athleteImage}
          alt="Athlete ITS Integrated Fitness Program"
          fill
          priority
          className="object-cover object-top md:object-center filter brightness-[0.98] contrast-[1.03] transition-all duration-700 ease-out"
          sizes="100vw"
        />

        {/* 
          Light Mode Luminous Overlay:
          Foto atlet tampil penuh di seluruh layar.
          Lapisan gradien terang transparan (via-50%) menjaga foto tetap terlihat jelas di seluruh layar,
          sekaligus memberikan keterbacaan teks dan formulir (Clean Light Mode) yang sempurna di bagian bawah/kanan.
        */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50/98 via-slate-50/80 via-45% to-slate-50/20" />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-transparent via-slate-50/40 to-slate-50/90" />
      </div>

      {/* ========================================================================= */}
      {/* 2. TOP HEADER (Logo Dual-Brand & Gender Switcher Floating)               */}
      {/* ========================================================================= */}
      <header className="w-full px-4 sm:px-8 py-4 sm:py-5 z-20">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo ITS & Olympus dengan Glass Backing Elegan */}
          <DualBrandLogo
            size="md"
            href="/"
            variant="light"
            className="bg-white/85 backdrop-blur-md px-3.5 py-2 rounded-2xl shadow-sm border border-white/60"
          />

          <div className="flex items-center gap-2.5">
            {/* Switcher Foto Atlet: Pria / Wanita */}
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/85 backdrop-blur-md border border-white/60 text-xs font-bold text-slate-800 shadow-sm">
              <button
                type="button"
                onClick={() => setAthleteGender("male")}
                className={`px-3 py-1 rounded-full transition-all flex items-center gap-1.5 ${
                  athleteGender === "male"
                    ? "bg-brand-navy text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Dumbbell className="w-3.5 h-3.5" />
                <span>Pria</span>
              </button>
              <button
                type="button"
                onClick={() => setAthleteGender("female")}
                className={`px-3 py-1 rounded-full transition-all flex items-center gap-1.5 ${
                  athleteGender === "female"
                    ? "bg-brand-navy text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Activity className="w-3.5 h-3.5" />
                <span>Wanita</span>
              </button>
            </div>

            {/* Slogan Pill Badge */}
            <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-white/85 backdrop-blur-md text-brand-navy border border-white/60 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>Exercise is Medicine</span>
            </div>
          </div>

        </div>
      </header>

      {/* ========================================================================= */}
      {/* 3. MAIN CONTENT: FRAMELESS FLOATING FORM OVER FULL BACKGROUND             */}
      {/* ========================================================================= */}
      <main className="flex-1 flex flex-col justify-end md:justify-center items-center md:items-end px-4 sm:px-8 md:px-12 lg:px-20 py-6 sm:py-10 z-10 max-w-7xl mx-auto w-full">
        
        {/* Kontainer Form Frameless (Tanpa Kotak Kerangka) */}
        <div className="w-full max-w-md space-y-5">
          
          {/* Welcome Headline (Persis gaya RevoFit dalam Clean Light Mode) */}
          <div className="space-y-1">
            <p className="text-xs font-bold text-slate-600 tracking-wider uppercase drop-shadow-xs">
              Welcome to
            </p>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-brand-navy leading-tight drop-shadow-xs">
              ITS <span className="bg-gradient-to-r from-brand-navy via-[#003B73] to-[#0284C7] bg-clip-text text-transparent">Fitness Hub</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed drop-shadow-xs">
              Program kebugaran terintegrasi berbasis sains olahraga kolaborasi ITS &times; Olympus Training.
            </p>
          </div>

          {/* Form Masuk (Menempel langsung di latar, input putih floating dengan border halus) */}
          <LoginForm />

        </div>

      </main>

      {/* ========================================================================= */}
      {/* 4. MINIMALIST FOOTER                                                      */}
      {/* ========================================================================= */}
      <footer className="w-full py-3 px-6 text-center text-[11px] text-slate-600 z-10 drop-shadow-xs">
        <p>
          Kolaborasi Resmi Institut Teknologi Sepuluh Nopember &bull; &copy; {new Date().getFullYear()} OTS-ITS
        </p>
      </footer>

    </div>
  );
}
