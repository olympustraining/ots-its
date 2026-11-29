"use client";

import Image from "next/image";
import Link from "next/link";
import { logoutAction } from "@/server/actions/auth.actions";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { LogOut } from "lucide-react";

interface MemberNavbarProps {
  name?: string | null;
  username?: string | null;
}

export function MemberNavbar({ name, username }: MemberNavbarProps) {
  const displayName = name || username || "Member";
  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

  return (
    <header className="sticky top-0 z-30 h-16 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 flex items-center justify-between select-none">
      {/* Brand Logo Lockup: Logo Resmi ITS Integrated Fitness Program */}
      <Link href="/member" className="flex items-center gap-3 transition-opacity hover:opacity-95">
        <Image
          src="/images/logos/its-fitness-program-logo.webp"
          alt="ITS Integrated Fitness Program"
          width={180}
          height={54}
          className="h-9 sm:h-10 w-auto object-contain drop-shadow-xs"
          priority
        />
      </Link>

      {/* Member Profile & Logout */}
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex flex-col text-right">
          <span className="text-xs font-bold text-slate-800 leading-tight">
            {displayName}
          </span>
          <div className="flex items-center justify-end gap-1.5 mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-semibold text-emerald-700">
              Member Aktif
            </span>
          </div>
        </div>

        <Avatar className="h-8 w-8 border border-slate-200 bg-[#012A60] text-white">
          <AvatarFallback className="bg-[#012A60] text-white text-xs font-bold">
            {initials || "M"}
          </AvatarFallback>
        </Avatar>

        <form action={logoutAction}>
          <button
            type="submit"
            title="Keluar"
            className="p-2 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors border border-slate-200/60"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </form>
      </div>
    </header>
  );
}
