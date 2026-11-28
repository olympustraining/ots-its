import Image from "next/image";
import Link from "next/link";

interface DualBrandLogoProps {
  size?: "sm" | "md" | "lg";
  href?: string;
  className?: string;
  variant?: "light" | "dark";
}

export function DualBrandLogo({ size = "md", href = "/", className = "", variant = "dark" }: DualBrandLogoProps) {
  const dimensions = {
    sm: { img: 32, textTitle: "text-xs", textSub: "text-[9px]", gap: "gap-2.5" },
    md: { img: 40, textTitle: "text-sm", textSub: "text-[10px]", gap: "gap-3" },
    lg: { img: 48, textTitle: "text-base", textSub: "text-xs", gap: "gap-4" },
  }[size];

  const isDark = variant === "dark";
  const titleColor = isDark ? "text-white" : "text-brand-navy";
  const subColor = isDark ? "text-slate-300" : "text-slate-500";
  const dividerColor = isDark ? "bg-white/20" : "bg-slate-200";

  const content = (
    <div className={`flex items-center ${dimensions.gap} ${className}`}>
      {/* ITS Official Logo (Warna Biru Tema) */}
      <div className="flex items-center gap-2.5">
        <div className="relative shrink-0 flex items-center justify-center">
          <Image
            src="/images/logos/its-logo-sm.webp"
            alt="Logo Institut Teknologi Sepuluh Nopember"
            width={dimensions.img}
            height={dimensions.img}
            className="object-contain drop-shadow-md"
            priority
          />
        </div>
        <div className="hidden sm:block text-left select-none">
          <p className={`${dimensions.textTitle} font-black ${titleColor} leading-none tracking-tight`}>
            ITS
          </p>
          <p className={`${dimensions.textSub} font-semibold tracking-tight leading-tight mt-0.5 opacity-90`}>
            Institut Teknologi<br />Sepuluh Nopember
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className={`h-8 w-px ${dividerColor}`} />

      {/* Olympus Training Logo (Warna Biru Tema) */}
      <div className="flex items-center gap-2.5">
        <div className="relative shrink-0 flex items-center justify-center">
          <Image
            src="/images/logos/olympus-logo-blue-sm.webp"
            alt="Logo Olympus Training"
            width={dimensions.img}
            height={dimensions.img}
            className="object-contain drop-shadow-md rounded-full"
            priority
          />
        </div>
        <div className="text-left select-none">
          <p className={`${dimensions.textTitle} font-black tracking-tight ${titleColor} leading-none`}>
            OLYMPUS TRAINING
          </p>
          <p className={`${dimensions.textSub} font-bold tracking-wider leading-tight mt-0.5 ${isDark ? "text-cyan-400" : "text-slate-500"}`}>
            SPORT SCIENCE
          </p>
        </div>
      </div>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-block transition-opacity hover:opacity-90">
        {content}
      </Link>
    );
  }

  return content;
}
