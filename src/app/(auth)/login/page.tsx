import { LoginForm } from "@/components/forms/LoginForm";
import { DualBrandLogo } from "@/components/brand/DualBrandLogo";
import { LoginHeroShowcase } from "@/components/auth/LoginHeroShowcase";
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
        <div className="absolute top-1/2 -left-40 w-[550px] h-[550px] rounded-full bg-brand-orange/15 blur-3xl" />
      </div>

      {/* Main Grid: Split Screen on Desktop, Centered on Mobile */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 flex items-center justify-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Sisi Kiri: Visual Showcase Fotografi Atlet & Sport Science (Tampil di Desktop lg) */}
          <section className="hidden lg:flex lg:col-span-6 xl:col-span-7 flex-col justify-center space-y-6">
            <DualBrandLogo size="lg" href="/" />

            {/* Interactive Visual Hero Showcase (Fotografi Atlet Modern) */}
            <LoginHeroShowcase />
          </section>

          {/* Sisi Kanan: Kartu Form Login (Gaya Mobile App Modern) */}
          <section className="col-span-1 lg:col-span-6 xl:col-span-5 flex justify-center w-full">
            <div className="w-full max-w-md p-6 sm:p-9 rounded-[32px] border border-slate-200/90 bg-white shadow-2xl shadow-slate-200/80 backdrop-blur-sm space-y-6">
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
