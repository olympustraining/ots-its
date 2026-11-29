import Image from "next/image";
import Link from "next/link";

interface DualBrandLogoProps {
  size?: "sm" | "md" | "lg";
  href?: string;
  className?: string;
  variant?: "light" | "dark";
}

export function DualBrandLogo({
  size = "md",
  href = "/",
  className = "",
  variant = "light",
}: DualBrandLogoProps) {
  const isDark = variant === "dark";
  const titleColor = isDark ? "text-white" : "text-brand-navy";
  const subColor = isDark ? "text-slate-300" : "text-slate-500";
  const dividerColor = isDark ? "bg-white/30" : "bg-slate-300";

  // Ukuran icon proporsional per varian & responsif mobile/desktop
  const imgSizeClass = {
    sm: "w-7 h-7 sm:w-8 sm:h-8",
    md: "w-8 h-8 sm:w-10 sm:h-10",
    lg: "w-9 h-9 sm:w-12 sm:h-12",
  }[size];

  const titleSizeClass = {
    sm: "text-xs",
    md: "text-xs sm:text-sm",
    lg: "text-sm sm:text-base",
  }[size];

  const subSizeClass = {
    sm: "text-[8px]",
    md: "text-[8px] sm:text-[10px]",
    lg: "text-[9px] sm:text-xs",
  }[size];

  const gapClass = {
    sm: "gap-2 sm:gap-2.5",
    md: "gap-2.5 sm:gap-3.5",
    lg: "gap-3 sm:gap-4",
  }[size];

  const dividerHeightClass = {
    sm: "h-6 sm:h-7",
    md: "h-7 sm:h-8",
    lg: "h-8 sm:h-10",
  }[size];

  const content = (
    <div className={`inline-flex items-center ${gapClass} flex-nowrap shrink-0 select-none ${className}`}>
      {/* 1. Official ITS Logo & Text (Keduanya konsisten tampil di mobile & desktop) */}
      <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
        <div className="relative shrink-0 flex items-center justify-center">
          <Image
            src="/images/logos/its-logo-sm.webp"
            alt="Logo Institut Teknologi Sepuluh Nopember"
            width={40}
            height={40}
            className={`${imgSizeClass} object-contain drop-shadow-xs`}
            priority
          />
        </div>
        <div className="flex flex-col text-left">
          <p className={`${titleSizeClass} font-black ${titleColor} leading-none tracking-tight whitespace-nowrap`}>
            ITS
          </p>
          <p className={`${subSizeClass} font-semibold ${subColor} tracking-tight leading-tight mt-0.5 whitespace-nowrap`}>
            Institut Teknologi<br />Sepuluh Nopember
          </p>
        </div>
      </div>

      {/* 2. Divider Vertikal Kontras & Jelas */}
      <div className={`${dividerHeightClass} w-[1.5px] ${dividerColor} shrink-0 mx-0.5`} />

      {/* 3. Olympus Training Logo & Text */}
      <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
        <div className="relative shrink-0 flex items-center justify-center">
          <Image
            src="/images/logos/olympus-logo-blue-sm.webp"
            alt="Logo Olympus Training"
            width={40}
            height={40}
            className={`${imgSizeClass} object-contain drop-shadow-xs rounded-full`}
            priority
          />
        </div>
        <div className="flex flex-col text-left">
          <p className={`${titleSizeClass} font-black tracking-tight ${titleColor} leading-none whitespace-nowrap`}>
            OLYMPUS TRAINING
          </p>
          <p className={`${subSizeClass} font-bold tracking-wider leading-tight mt-0.5 ${isDark ? "text-cyan-400" : "text-slate-500"} whitespace-nowrap`}>
            SPORT SCIENCE
          </p>
        </div>
      </div>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex transition-opacity hover:opacity-90 shrink-0">
        {content}
      </Link>
    );
  }

  return content;
}
