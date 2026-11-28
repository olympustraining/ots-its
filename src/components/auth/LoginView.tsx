import Image from "next/image";
import { LoginForm } from "@/components/forms/LoginForm";
import { DualBrandLogo } from "@/components/brand/DualBrandLogo";

export function LoginView() {
  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden bg-white selection:bg-brand-navy selection:text-white">
      
      {/* ========================================================================= */}
      {/* 1. ATHLETE BACKGROUND (Responsif: Full-bleed Mobile, Proporsional Desktop)*/}
      {/* ========================================================================= */}
      <div className="fixed inset-y-0 left-0 w-full md:w-3/5 lg:w-1/2 xl:w-7/12 -z-10 select-none overflow-hidden">
        <Image
          src="/images/hero/hero-male.webp"
          alt="Athlete ITS Integrated Fitness Program"
          fill
          priority
          className="object-cover object-top filter brightness-[1.0] contrast-[1.02]"
          sizes="(min-width: 1024px) 50vw, (min-width: 768px) 60vw, 100vw"
        />

        {/* Mobile Fade: Memudar di 35% terbawah agar teks form mobile terbaca jelas */}
        <div className="md:hidden absolute inset-0 bg-gradient-to-t from-white via-white/95 via-35% to-transparent" />

        {/* Desktop & Tablet Fade: Memudar halus ke arah kanan (area formulir) dan bawah */}
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-transparent via-white/50 via-55% to-white" />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-white via-transparent via-15% to-transparent" />
      </div>

      {/* ========================================================================= */}
      {/* 2. TOP HEADER: MINIMALIST LOGOS (Tanpa Background Badge & Tanpa Switcher)  */}
      {/* ========================================================================= */}
      <header className="w-full px-5 sm:px-8 py-3.5 sm:py-5 z-20">
        <div className="max-w-md md:max-w-7xl mx-auto flex items-center justify-between">
          <DualBrandLogo
            size="md"
            href="/"
            variant="light"
          />
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 3. MAIN CONTENT: COMPACT FRAMELESS FORM (Tidak naik terlalu tinggi)        */}
      {/* ========================================================================= */}
      <main className="flex-1 flex flex-col justify-end md:justify-center items-center md:items-end px-5 sm:px-8 md:px-12 lg:px-20 pb-2 sm:pb-6 z-10 max-w-7xl mx-auto w-full">
        
        <div className="w-full max-w-md space-y-3">
          
          {/* Welcome Headline dengan nama resmi: ITS Integrated Fitness Program */}
          <div className="space-y-0.5">
            <p className="text-xs font-medium text-slate-500">
              Selamat datang di
            </p>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#012A60] leading-snug">
              ITS Integrated Fitness Program
            </h1>
            <p className="text-xs text-slate-600 leading-normal">
              Program kebugaran terintegrasi berbasis sains olahraga.
            </p>
          </div>

          {/* Form Masuk Minimalis & Kompak */}
          <LoginForm />

        </div>

      </main>

      {/* ========================================================================= */}
      {/* 4. MINIMALIST COMPACT FOOTER                                              */}
      {/* ========================================================================= */}
      <footer className="w-full py-2.5 px-6 text-center text-[10px] text-slate-400 z-10">
        <p>
          &copy; {new Date().getFullYear()} OTS-ITS &bull; Institut Teknologi Sepuluh Nopember
        </p>
      </footer>

    </div>
  );
}
