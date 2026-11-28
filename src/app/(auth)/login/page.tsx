import Image from "next/image";
import { LoginForm } from "@/components/forms/LoginForm";
import { DualBrandLogo } from "@/components/brand/DualBrandLogo";
import { Sparkles, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Masuk ke Sistem | ITS Integrated Fitness Program × Olympus Training",
  description: "Portal masuk resmi member, coach, dan administrator ITS Integrated Fitness Program",
};

export default function LoginPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden selection:bg-brand-navy selection:text-white">
      {/* 1. Full-Screen Background Athlete Photo */}
      <div className="fixed inset-0 -z-20 w-full h-full">
        <Image
          src="/images/hero/hero-male.webp"
          alt="Athlete ITS Integrated Fitness Program"
          fill
          priority
          className="object-cover object-top sm:object-center filter brightness-[0.82] contrast-[1.05]"
        />
        {/* Cinematic Gradient Overlays for Readability and Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-slate-950/20" />
        <div className="absolute inset-0 bg-brand-navy/20 mix-blend-multiply" />
      </div>

      {/* 2. Top Header Bar with Glassmorphism */}
      <header className="w-full px-6 py-4 z-10 flex items-center justify-between">
        <div className="max-w-6xl mx-auto w-full flex items-center justify-between">
          {/* Official Dual Brand Header on Glass Pill */}
          <div className="px-4 py-2 rounded-2xl bg-white/90 backdrop-blur-md shadow-lg border border-white/50">
            <DualBrandLogo size="sm" href="/" />
          </div>

          {/* Slogan Pill */}
          <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-slate-950/60 backdrop-blur-md text-white border border-white/20 shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
            <span>Exercise is Medicine</span>
          </div>
        </div>
      </header>

      {/* 3. Centered Main Card (Frosted Glass Clean Light Form) */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 md:p-8 z-10 my-4">
        <div className="w-full max-w-md space-y-4">
          
          {/* Card Form with Modern Frosted Glass Elevation */}
          <div className="w-full p-6 sm:p-9 rounded-[32px] border border-white/70 bg-white/92 backdrop-blur-2xl shadow-2xl shadow-slate-950/50 space-y-6">
            {/* Header inside Card */}
            <div className="flex sm:hidden justify-center pb-2 border-b border-slate-100">
              <DualBrandLogo size="sm" href="/" />
            </div>

            {/* Form */}
            <LoginForm />
          </div>

          {/* Bottom Trust Badge */}
          <div className="flex items-center justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold bg-slate-950/60 backdrop-blur-md text-white border border-white/20 shadow-md">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Sistem Digital Resmi ITS &times; Olympus Training</span>
            </div>
          </div>
        </div>
      </main>

      {/* 4. Minimalist Transparent Footer */}
      <footer className="w-full py-3 px-6 text-center text-xs text-white/80 z-10 drop-shadow-sm">
        <p className="font-medium">
          Build Strength &bull; Improve Endurance &bull; Enhance Mobility &bull; &copy; {new Date().getFullYear()} OTS-ITS
        </p>
      </footer>
    </div>
  );
}
