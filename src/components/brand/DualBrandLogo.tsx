import Image from "next/image";
import Link from "next/link";

interface DualBrandLogoProps {
  size?: "sm" | "md" | "lg";
  href?: string;
  className?: string;
}

export function DualBrandLogo({ size = "md", href = "/", className = "" }: DualBrandLogoProps) {
  const dimensions = {
    sm: { img: 32, textTitle: "text-xs", textSub: "text-[9px]", gap: "gap-2.5" },
    md: { img: 40, textTitle: "text-sm", textSub: "text-[10px]", gap: "gap-3" },
    lg: { img: 52, textTitle: "text-base", textSub: "text-xs", gap: "gap-4" },
  }[size];

  const content = (
    <div className={`flex items-center ${dimensions.gap} ${className}`}>
      {/* ITS Official Logo */}
      <div className="flex items-center gap-2">
        <div className="relative shrink-0 flex items-center justify-center">
          <Image
            src="/images/logos/its-logo-sm.webp"
            alt="Logo Institut Teknologi Sepuluh Nopember"
            width={dimensions.img}
            height={dimensions.img}
            className="object-contain drop-shadow-sm"
            priority
          />
        </div>
        <div className="hidden sm:block text-left select-none">
          <p className={`${dimensions.textTitle} font-extrabold text-brand-navy leading-none tracking-tight`}>
            ITS
          </p>
          <p className={`${dimensions.textSub} text-slate-500 font-semibold tracking-wider`}>
            SURABAYA
          </p>
        </div>
      </div>

      {/* Elegant Divider */}
      <div className="h-7 w-px bg-slate-200" />

      {/* Olympus Training Official Logo */}
      <div className="flex items-center gap-2">
        <div className="relative shrink-0 flex items-center justify-center">
          <Image
            src="/images/logos/olympus-logo-sm.webp"
            alt="Logo Olympus Training Fitness & Sport Science"
            width={dimensions.img}
            height={dimensions.img}
            className="object-contain drop-shadow-sm rounded-full"
            priority
          />
        </div>
        <div className="text-left select-none">
          <p className={`${dimensions.textTitle} font-black tracking-tight text-slate-900 leading-none`}>
            OLYMPUS <span className="text-brand-orange">TRAINING</span>
          </p>
          <p className={`${dimensions.textSub} text-slate-500 font-bold tracking-wider`}>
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
