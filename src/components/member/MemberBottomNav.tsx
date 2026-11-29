"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, QrCode, Dumbbell, User } from "lucide-react";

export function MemberBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-lg border-t border-slate-200/90 z-40 py-1.5 px-4 flex items-center justify-around shadow-lg">
      <Link
        href="/member"
        className={`flex flex-col items-center py-1 px-3 rounded-md text-[10px] font-semibold transition-colors ${
          pathname === "/member"
            ? "text-[#012A60]"
            : "text-slate-400 hover:text-slate-600"
        }`}
      >
        <Home className="w-5 h-5 mb-0.5" />
        <span>Beranda</span>
      </Link>

      <a
        href="#qr-pass"
        className="flex flex-col items-center py-1 px-3 rounded-md text-[10px] font-semibold text-slate-400 hover:text-[#012A60] transition-colors"
      >
        <div className="-mt-4 w-10 h-10 rounded-full bg-[#012A60] text-white flex items-center justify-center shadow-md border-2 border-white">
          <QrCode className="w-5 h-5" />
        </div>
        <span className="mt-0.5">QR Pass</span>
      </a>

      <a
        href="#programs"
        className="flex flex-col items-center py-1 px-3 rounded-md text-[10px] font-semibold text-slate-400 hover:text-[#012A60] transition-colors"
      >
        <Dumbbell className="w-5 h-5 mb-0.5" />
        <span>Program</span>
      </a>

      <a
        href="#profile"
        className="flex flex-col items-center py-1 px-3 rounded-md text-[10px] font-semibold text-slate-400 hover:text-[#012A60] transition-colors"
      >
        <User className="w-5 h-5 mb-0.5" />
        <span>Profil</span>
      </a>
    </nav>
  );
}
