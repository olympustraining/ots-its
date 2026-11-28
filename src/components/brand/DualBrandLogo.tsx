import Image from "next/image";
import Link from "next/link";

interface DualBrandLogoProps {
  size?: "sm" | "md" | "lg";
  href?: string;
  className?: string;
  variant?: "default" | "white";
}

export function DualBrandLogo({ size = "md", href = "/", className = "", variant = "default" }: DualBrandLogoProps) {
  const dimensions = {
    sm: { img: 32, textTitle: "text-xs", textSub: "text-[9px]", gap: "gap-2.5" },
    md: { img: 40, textTitle: "text-sm", textSub: "text-[10px]", gap: "gap-3" },
    lg: { img: 50, textTitle: "text-base", textSub: "text-xs", gap: "gap-4" },
  }[size];

  const content = (
    <div className={`flex items-center ${dimensions.gap} ${className}`}>
      {/* ITS Official Logo (Disesuaikan dengan warna tema Navy Blue) */}
      <div className="flex items-center gap-2.5">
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
          <p className={`${dimensions.textTitle} font-black text-brand-navy leading-none tracking-tight`}>
            ITS
          </p>
          <p className={`${dimensions.textSub} text-slate-500 font-bold tracking-tight leading-tight mt-0.5`}>
            Institut Teknologi<br />Sepuluh Nopember
          </p>
        </div>
      </div>

      {/* Elegant Divider */}
      <div className="h-8 w-px bg-slate-200" />

      {/* Olympus Training Official Logo (Versi Monokrom / Putih Harmonis) */}
      <div className="flex items-center gap-2.5">
        <div className="relative shrink-0 flex items-center justify-center">
          {variant === "white" ? (
            <Image
              src="/images/logos/olympus-logo-trans-white-sm.webp"
              alt="Logo Olympus Training"
              width={dimensions.img}
              height={dimensions.img}
              className="object-contain drop-shadow-sm"
              priority
            />
          ) : (
            <div className="p-0.5 rounded-full bg-slate-100 border border-slate-200/80 shadow-sm flex items-center justify-center">
              <Image
                src="/images/logos/olympus-logo-white-sm.webp"
                alt="Logo Olympus Training Fitness & Sport Science"
                width={dimensions.img - 2}
                height={dimensions.img - 2}
                className="object-contain rounded-full"
                priority
              />
            </div>
          )}
        </div>
        <div className="text-left select-none">
          <p className={`${dimensions.textTitle} font-black tracking-tight text-brand-navy leading-none`}>
            OLYMPUS TRAINING
          </p>
          <p className={`${dimensions.textSub} text-slate-500 font-bold tracking-wider leading-tight mt-0.5`}>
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
