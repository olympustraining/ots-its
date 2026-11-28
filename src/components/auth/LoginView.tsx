"use client";

import { useState } from "react";
import Image from "next/image";
import { LoginForm } from "@/components/forms/LoginForm";
import { DualBrandLogo } from "@/components/brand/DualBrandLogo";
import { Sparkles, Activity, ShieldCheck, Dumbbell } from "lucide-react";

export function LoginView() {
  const [athleteGender, setAthleteGender] = useState<"male" | "female">("male");
  const athleteImage = athleteGender === "male" ? "/images/hero/hero-male.webp" : "/images/hero/hero-female.webp";

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-slate-50 text-slate-900 selection:bg-brand-navy selection:text-white overflow-x-hidden">
      
      {/* ========================================================================= */}
      {/* 1. DESKTOP & TABLET: LEFT HERO SHOWCASE (Athlete Visual & Sport Science) */}
      {/* ========================================================================= */}
      <div className="relative hidden md:flex md:w-1/2 lg:w-7/12 xl:w-3/5 min-h-screen flex-col justify-between p-8 lg:p-12 xl:p-16 overflow-hidden bg-slate-950 text-white select-none">
        
        {/* Full-Bleed Athlete Photo */}
        <div className="absolute inset-0 z-0">
          <Image
            src={athleteImage}
            alt="Athlete ITS Integrated Fitness Program"
            fill
            priority
            className="object-cover object-top lg:object-center filter brightness-[0.88] contrast-[1.05] transition-all duration-700 ease-out"
            sizes="(min-width: 1280px) 60vw, (min-width: 768px) 50vw, 100vw"
          />
          {/* Subtle Dynamic Gradients: Menjaga kejernihan foto atlet sekaligus memastikan teks terbaca jelas */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 via-55% to-slate-950/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-slate-950/40" />
        </div>

        {/* Top Header Badge & Athlete Photo Switcher */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white/10 backdrop-blur-md text-white border border-white/20 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>ITS &times; Olympus Training</span>
          </div>

          {/* Switcher Foto Atlet: Pria / Wanita */}
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-xs font-semibold text-white/90">
            <button
              type="button"
              onClick={() => setAthleteGender("male")}
              className={`px-3 py-1 rounded-full transition-all duration-200 flex items-center gap-1.5 ${
                athleteGender === "male"
                  ? "bg-white text-slate-950 shadow-md font-bold"
                  : "text-white/70 hover:text-white"
              }`}
            >
              <Dumbbell className="w-3.5 h-3.5" />
              <span>Pria</span>
            </button>
            <button
              type="button"
              onClick={() => setAthleteGender("female")}
              className={`px-3 py-1 rounded-full transition-all duration-200 flex items-center gap-1.5 ${
                athleteGender === "female"
                  ? "bg-white text-slate-950 shadow-md font-bold"
                  : "text-white/70 hover:text-white"
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Wanita</span>
            </button>
          </div>
        </div>

        {/* Bottom Headline & Sport Science Metrics (Desktop & Tablet) */}
        <div className="relative z-10 space-y-6 max-w-xl">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-widest bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Exercise is Medicine</span>
            </div>
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-black tracking-tight leading-tight text-white drop-shadow-md">
              Transformasi Kebugaran Berbasis Sains Olahraga.
            </h2>
            <p className="text-sm lg:text-base text-slate-200 font-medium leading-relaxed drop-shadow">
              Program kebugaran terintegrasi resmi Institut Teknologi Sepuluh Nopember bersama Olympus Training. Evaluasi VO2 Max, pembentukan postur, dan nutrisi terukur.
            </p>
          </div>

          {/* 3 Metric Badges */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 space-y-0.5">
              <p className="text-lg lg:text-xl font-black text-white">1,200+</p>
              <p className="text-[11px] font-medium text-slate-300">Member Aktif</p>
            </div>
            <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 space-y-0.5">
              <p className="text-lg lg:text-xl font-black text-white">100%</p>
              <p className="text-[11px] font-medium text-slate-300">Coach Tersertifikasi</p>
            </div>
            <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 space-y-0.5">
              <p className="text-lg lg:text-xl font-black text-white">Evidence</p>
              <p className="text-[11px] font-medium text-slate-300">Sport Science</p>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. MOBILE: TOP HERO ZONE (< 768px: Athlete Photography Seamless Header)   */}
      {/* ========================================================================= */}
      <div className="relative md:hidden w-full h-[38vh] min-h-[270px] max-h-[360px] overflow-hidden bg-slate-950 select-none">
        {/* Foto Atlet Mobile */}
        <Image
          src={athleteImage}
          alt="Athlete ITS Integrated Fitness Program"
          fill
          priority
          className="object-cover object-top filter brightness-[0.96] contrast-[1.03] transition-all duration-700 ease-out"
          sizes="100vw"
        />
        
        {/* Seamless Fade: Transisi dari foto atlet di atas ke kanvas terang (slate-50) di bawah */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-slate-50/70 via-45% to-transparent" />
        
        {/* Top Floating Bar di Mobile */}
        <div className="absolute top-0 inset-x-0 p-4 flex items-center justify-between z-10">
          <DualBrandLogo size="sm" href="/" variant="light" className="bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-2xl shadow-sm border border-slate-200/80" />
          
          {/* Switcher Foto Atlet di Mobile */}
          <div className="inline-flex items-center gap-1 p-0.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/80 text-[11px] font-bold text-slate-700 shadow-sm">
            <button
              type="button"
              onClick={() => setAthleteGender("male")}
              className={`px-2.5 py-1 rounded-full transition-all ${
                athleteGender === "male"
                  ? "bg-brand-navy text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Pria
            </button>
            <button
              type="button"
              onClick={() => setAthleteGender("female")}
              className={`px-2.5 py-1 rounded-full transition-all ${
                athleteGender === "female"
                  ? "bg-brand-navy text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Wanita
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. AUTHENTICATION COLUMN: CLEAN LIGHT MODE & FRAMELESS FORM (All Devices) */}
      {/* ========================================================================= */}
      <div className="w-full md:w-1/2 lg:w-5/12 xl:w-2/5 flex flex-col justify-between p-5 sm:p-8 md:p-8 lg:p-12 xl:p-14 bg-slate-50 z-10 min-h-[62vh] md:min-h-screen">
        
        {/* Desktop/Tablet Header (Logo & Slogan) */}
        <div className="hidden md:flex items-center justify-between pb-4">
          <DualBrandLogo size="md" href="/" variant="light" />
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-white text-brand-navy border border-slate-200 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
            <span>Exercise is Medicine</span>
          </div>
        </div>

        {/* Center Content: Welcome Header & Frameless Floating Form */}
        <div className="max-w-md mx-auto w-full space-y-5 my-auto py-2">
          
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

          {/* Form Masuk (Frameless tanpa boks kerangka kaku) */}
          <LoginForm />

        </div>

        {/* Minimalist Footer */}
        <footer className="pt-6 pb-2 text-center text-[11px] text-slate-500">
          <p>
            Kolaborasi Resmi Institut Teknologi Sepuluh Nopember &bull; &copy; {new Date().getFullYear()} OTS-ITS
          </p>
        </footer>

      </div>

    </div>
  );
}
