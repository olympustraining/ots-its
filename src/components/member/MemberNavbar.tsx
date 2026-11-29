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
      {/* Brand Logo Lockup */}
      <Link href="/member" className="flex items-center gap-3">
        <div className="flex items-center -space-x-2 shrink-0">
          <div className="relative z-10 w-8 h-8 rounded-lg bg-white border border-slate-200 shadow-xs flex items-center justify-center p-1">
            <Image
              src="/images/logos/its-logo-sm.webp"
              alt="Logo ITS"
              width={24}
              height={24}
              className="object-contain"
              priority
            />
          </div>
          <div className="relative z-0 w-8 h-8 rounded-lg bg-sky-50 border border-slate-200 shadow-xs flex items-center justify-center p-1">
            <Image
              src="/images/logos/olympus-logo-blue-sm.webp"
              alt="Logo Olympus"
              width={24}
              height={24}
              className="object-contain rounded-full"
              priority
            />
          </div>
        </div>

        <div className="flex flex-col text-left">
          <span className="text-xs font-black tracking-tight text-[#012A60] leading-tight">
            ITS Member Hub
          </span>
          <span className="text-[10px] text-slate-500 font-semibold tracking-tight leading-tight">
            Integrated Fitness Program
          </span>
        </div>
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
            className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors border border-slate-200/60"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </form>
      </div>
    </header>
  );
}
