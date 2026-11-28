"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Sparkles, Dumbbell, HeartPulse, Activity, ChevronRight, ChevronLeft, ShieldCheck } from "lucide-react";

interface AthleteSlide {
  id: string;
  image: string;
  title: string;
  category: string;
  badge: string;
  quote: string;
  statLabel: string;
  statValue: string;
}

const ATHLETE_SLIDES: AthleteSlide[] = [
  {
    id: "strength",
    image: "/images/hero/hero-male.webp",
    title: "FoundFit Strength",
    category: "Latihan Kekuatan Fungsional",
    badge: "Kekuatan & Ketahanan",
    quote: "Bangun postur kokoh, kekuatan otot fungsional, dan stamina optimal.",
    statLabel: "Skor Kesiapan",
    statValue: "82% (Baik)",
  },
  {
    id: "mobility",
    image: "/images/hero/hero-female.webp",
    title: "Mobility & Yoga",
    category: "Kelenturan & Pemulihan Aktif",
    badge: "Mobilitas & Fleksibilitas",
    quote: "Jaga fleksibilitas sendi, sirkulasi pernapasan, dan pemulihan performa.",
    statLabel: "VO₂ Max Rata-rata",
    statValue: "44.8 ml/kg",
  },
];

export function LoginHeroShowcase() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % ATHLETE_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = ATHLETE_SLIDES[currentSlide];

  return (
    <div className="relative w-full h-[620px] rounded-[32px] overflow-hidden shadow-2xl border border-slate-800/20 group select-none bg-slate-950">
      {/* Background Image with Smooth Cross-Fade */}
      {ATHLETE_SLIDES.map((item, index) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
          }`}
        >
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover object-top filter brightness-95"
            priority={index === 0}
          />
        </div>
      ))}

      {/* Cinematic Dark Gradient Vignette for Text Contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/60 via-transparent to-transparent" />

      {/* Top Floating Badges */}
      <div className="absolute top-6 inset-x-6 flex items-center justify-between z-10">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white/90 backdrop-blur-md text-brand-navy shadow-lg border border-white/40">
          <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
          <span>Exercise is Medicine</span>
        </div>

        {/* Telemetry Readiness Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold bg-slate-950/70 backdrop-blur-md text-white border border-white/20 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{slide.statLabel}: <span className="text-emerald-400">{slide.statValue}</span></span>
        </div>
      </div>

      {/* Bottom Content Area */}
      <div className="absolute bottom-6 inset-x-6 z-10 space-y-4">
        {/* Category Pill */}
        <div className="inline-block px-3 py-1 rounded-lg bg-brand-orange text-white text-[11px] font-extrabold uppercase tracking-wider shadow-md">
          {slide.badge}
        </div>

        {/* Title & Slogan */}
        <div className="space-y-1.5">
          <h3 className="text-3xl font-black tracking-tight text-white drop-shadow-md">
            {slide.title}
          </h3>
          <p className="text-sm text-slate-200/90 font-medium leading-relaxed max-w-sm drop-shadow-sm">
            {slide.quote}
          </p>
        </div>

        {/* Bottom Bar: Slide Indicators & Navigation Buttons */}
        <div className="flex items-center justify-between pt-2 border-t border-white/15">
          {/* Slide Indicator Dots */}
          <div className="flex items-center gap-2">
            {ATHLETE_SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentSlide ? "w-8 bg-brand-orange" : "w-2 bg-white/40 hover:bg-white/70"
                }`}
                aria-label={`Pindah ke slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Prev / Next Mini Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCurrentSlide((prev) => (prev - 1 + ATHLETE_SLIDES.length) % ATHLETE_SLIDES.length)}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-md text-white flex items-center justify-center transition-all border border-white/20"
              aria-label="Slide sebelumnya"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setCurrentSlide((prev) => (prev + 1) % ATHLETE_SLIDES.length)}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-md text-white flex items-center justify-center transition-all border border-white/20"
              aria-label="Slide selanjutnya"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
