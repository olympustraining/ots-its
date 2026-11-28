"use client";

import { useState } from "react";
import Image from "next/image";
import { LoginForm } from "@/components/forms/LoginForm";
import { DualBrandLogo } from "@/components/brand/DualBrandLogo";

export function LoginView() {
  const [athleteGender, setAthleteGender] = useState<"male" | "female">("male");
  const athleteImage = athleteGender === "male" ? "/images/hero/hero-male.webp" : "/images/hero/hero-female.webp";

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden selection:bg-brand-navy selection:text-white">
      
      {/* ========================================================================= */}
      {/* 1. FULL-BLEED ATHLETE BACKGROUND (100vw x 100vh di Desktop & Mobile)     */}
      {/* ========================================================================= */}
      <div className="fixed inset-0 w-full h-full -z-10 select-none overflow-hidden">
        <Image
          src={athleteImage}
          alt="Athlete ITS Integrated Fitness Program"
          fill
          priority
          className="object-cover object-top md:object-center filter brightness-[1.0] contrast-[1.02] transition-all duration-700 ease-out"
          sizes="100vw"
        />

        {/* Seamless Luminous Light-Mode Gradient: Memudar secara lembut dari foto atlet di atas ke putih bersih di area form */}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/85 via-50% to-transparent" />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-white/90" />
      </div>

      {/* ========================================================================= */}
      {/* 2. TOP HEADER: MINIMALIST LOGOS (Tanpa Background Badge) & SWITCHER        */}
      {/* ========================================================================= */}
      <header className="w-full px-5 sm:px-8 py-5 sm:py-6 z-20">
        <div className="max-w-md md:max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo ITS & Olympus MURNI tanpa background badge kotak pembungkus */}
          <DualBrandLogo
            size="md"
            href="/"
            variant="light"
          />

          {/* Minimalist Switcher Pria / Wanita */}
          <div className="inline-flex items-center p-0.5 rounded-full bg-slate-200/60 backdrop-blur-sm text-xs font-medium text-slate-700">
            <button
              type="button"
              onClick={() => setAthleteGender("male")}
              className={`px-3 py-1 rounded-full transition-all ${
                athleteGender === "male"
                  ? "bg-white text-[#012A60] font-bold shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Pria
            </button>
            <button
              type="button"
              onClick={() => setAthleteGender("female")}
              className={`px-3 py-1 rounded-full transition-all ${
                athleteGender === "female"
                  ? "bg-white text-[#012A60] font-bold shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Wanita
            </button>
          </div>

        </div>
      </header>

      {/* ========================================================================= */}
      {/* 3. MAIN CONTENT: MINIMALIST FRAMELESS FLOATING FORM                       */}
      {/* ========================================================================= */}
      <main className="flex-1 flex flex-col justify-end md:justify-center items-center md:items-end px-5 sm:px-8 md:px-12 lg:px-20 py-6 sm:py-10 z-10 max-w-7xl mx-auto w-full">
        
        <div className="w-full max-w-md space-y-5">
          
          {/* Welcome Headline persis referensi pengguna */}
          <div className="space-y-1">
            <p className="text-sm font-normal text-slate-600">
              Selamat datang di
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#012A60] leading-tight">
              ITS Fitness Hub
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-0.5">
              Program kebugaran terintegrasi berbasis sains olahraga.
            </p>
          </div>

          {/* Form Masuk Minimalis (Frameless tanpa boks kerangka) */}
          <LoginForm />

        </div>

      </main>

      {/* ========================================================================= */}
      {/* 4. MINIMALIST FOOTER                                                      */}
      {/* ========================================================================= */}
      <footer className="w-full py-4 px-6 text-center text-xs text-slate-500 z-10">
        <p>
          &copy; {new Date().getFullYear()} OTS-ITS &bull; Institut Teknologi Sepuluh Nopember
        </p>
      </footer>

    </div>
  );
}
