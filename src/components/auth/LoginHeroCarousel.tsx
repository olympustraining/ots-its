"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";

export interface HeroSlide {
  src: string;
  alt: string;
}

export const DEFAULT_HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/hero/hero-1.webp",
    alt: "Male Athlete with Dumbbell Racks - ITS Integrated Fitness Program",
  },
  {
    src: "/images/hero/hero-2.webp",
    alt: "Female Athlete in Modern Sunlit Gym - ITS Integrated Fitness Program",
  },
  {
    src: "/images/hero/hero-3.webp",
    alt: "Male Athlete at Workout Bench - ITS Integrated Fitness Program",
  },
  {
    src: "/images/hero/hero-4.webp",
    alt: "Female Athlete in Functional Training Area - ITS Integrated Fitness Program",
  },
  {
    src: "/images/hero/hero-5.webp",
    alt: "Male Athlete at Cable Training Station - ITS Integrated Fitness Program",
  },
];

interface LoginHeroCarouselProps {
  slides?: HeroSlide[];
  intervalMs?: number;
}

export function LoginHeroCarousel({
  slides = DEFAULT_HERO_SLIDES,
  intervalMs = 3000,
}: LoginHeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = setInterval(() => {
      nextSlide();
    }, intervalMs);

    return () => clearInterval(timer);
  }, [nextSlide, intervalMs, slides.length]);

  return (
    <div className="absolute inset-y-0 left-0 w-full md:w-3/5 lg:w-1/2 xl:w-7/12 z-0 select-none overflow-hidden pointer-events-none">
      {/* Stacked Slides with Smooth 1-second Crossfade */}
      {slides.map((slide, index) => {
        const isActive = index === currentIndex;
        return (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority
              className="object-cover object-top filter brightness-[1.0] contrast-[1.02]"
              sizes="(min-width: 1024px) 50vw, (min-width: 768px) 60vw, 100vw"
            />
          </div>
        );
      })}

      {/* Mobile Fade: Memudar di 35% terbawah agar teks form mobile terbaca jelas */}
      <div className="md:hidden absolute inset-0 bg-gradient-to-t from-white via-white/95 via-35% to-transparent z-20" />

      {/* Desktop & Tablet Fade: Memudar halus ke arah kanan (area formulir) */}
      <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-transparent via-white/30 via-50% to-white z-20" />

      {/* Subtle Slide Indicators */}
      <div className="absolute top-20 left-5 sm:left-8 md:top-auto md:bottom-5 md:left-8 z-30 flex items-center gap-1.5 pointer-events-auto">
        {slides.map((_, index) => {
          const isActive = index === currentIndex;
          return (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Slide ${index + 1}`}
              className={`h-1 rounded-full transition-all duration-500 ${
                isActive
                  ? "w-6 bg-[#012A60] shadow-sm"
                  : "w-1.5 bg-slate-300 hover:bg-slate-400"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
