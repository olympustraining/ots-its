import { LoginForm } from "@/components/forms/LoginForm";
import { DualBrandLogo } from "@/components/brand/DualBrandLogo";
import { LoginHeroCarousel } from "@/components/auth/LoginHeroCarousel";

export function LoginView() {
  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden bg-white selection:bg-brand-navy selection:text-white">
      
      {/* ========================================================================= */}
      {/* 1. ATHLETE BACKGROUND SLIDESHOW (Rotasi otomatis setiap 3 detik)           */}
      {/* ========================================================================= */}
      <LoginHeroCarousel intervalMs={3000} />

      {/* ========================================================================= */}
      {/* 2. TOP HEADER: MINIMALIST LOGOS (z-10 di atas background)                  */}
      {/* ========================================================================= */}
      <header className="relative w-full px-5 sm:px-8 py-3.5 sm:py-5 z-10">
        <div className="max-w-md md:max-w-7xl mx-auto flex items-center justify-between">
          <DualBrandLogo
            size="md"
            href="/"
            variant="light"
          />
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 3. MAIN CONTENT: COMPACT FRAMELESS FORM (z-10 di atas background)          */}
      {/* ========================================================================= */}
      <main className="relative flex-1 flex flex-col justify-end md:justify-center items-center md:items-end px-5 sm:px-8 md:px-12 lg:px-20 pb-2 sm:pb-6 z-10 max-w-7xl mx-auto w-full">
        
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
      {/* 4. MINIMALIST COMPACT FOOTER (z-10 di atas background)                     */}
      {/* ========================================================================= */}
      <footer className="relative w-full py-2.5 px-6 text-center text-[10px] text-slate-400 z-10">
        <p>
          &copy; {new Date().getFullYear()} OTS-ITS &bull; Institut Teknologi Sepuluh Nopember
        </p>
      </footer>

    </div>
  );
}
