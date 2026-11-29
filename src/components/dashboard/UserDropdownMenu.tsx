"use client";

import Link from "next/link";
import { logoutAction } from "@/server/actions/auth.actions";
import { UserRole } from "@/lib/auth/session";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  LogOut,
  ShieldCheck,
  UserCheck,
  User,
  Settings,
  Sparkles,
} from "lucide-react";

interface UserDropdownMenuProps {
  name?: string | null;
  username?: string | null;
  role: UserRole;
  phone?: string | null;
  email?: string | null;
}

export function UserDropdownMenu({
  name,
  username,
  role,
  email,
}: UserDropdownMenuProps) {
  const displayName = name || username || "Pengguna";
  const userEmail = email || `${username ? `@${username}` : "admin@its.ac.id"}`;

  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

  const isSuperadmin = role === "SUPERADMIN";

  return (
    <DropdownMenu>
      {/* ===================================================================== */}
      {/* 1. TRIGGER: AVATAR BERSIH TANPA KERANGKA (SESUAI KONSEP SHADCN)       */}
      {/* ===================================================================== */}
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Menu Pengguna"
          className="relative size-8 rounded-full p-0 border-0 bg-transparent hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#012A60]/20 transition-transform active:scale-95 shrink-0"
        >
          <Avatar className="size-8 rounded-full border border-slate-200/90 shadow-2xs">
            <AvatarImage
              src="/images/avatars/user-avatar.png"
              alt={displayName}
            />
            <AvatarFallback className="rounded-full bg-[#012A60] text-white text-xs font-bold">
              {initials || "U"}
            </AvatarFallback>
          </Avatar>
          <span className="absolute bottom-0 right-0 size-2 rounded-full bg-emerald-500 ring-2 ring-white" />
        </button>
      </DropdownMenuTrigger>

      {/* ===================================================================== */}
      {/* 2. DROPDOWN CONTENT: OFFICIAL SHADCN USER-NAV PATTERN                 */}
      {/* ===================================================================== */}
      <DropdownMenuContent
        className="w-56 bg-white border border-slate-200/80 shadow-md rounded-lg p-1"
        align="end"
        sideOffset={6}
      >
        <DropdownMenuLabel className="font-normal px-2.5 py-2">
          <div className="flex flex-col space-y-1">
            <p className="text-xs font-bold text-slate-900 leading-none truncate">
              {displayName}
            </p>
            <p className="text-[11px] text-slate-500 leading-none truncate">
              {userEmail}
            </p>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator className="bg-slate-100 my-1" />

        <DropdownMenuGroup className="space-y-0.5">
          <DropdownMenuItem asChild>
            <Link
              href="/dashboard"
              className="flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 hover:text-slate-900 hover:bg-slate-100/80 rounded-md cursor-pointer transition-colors"
            >
              <User className="size-3.5 text-slate-400" />
              <span>Profil Pengguna</span>
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem asChild>
            <Link
              href="/dashboard/settings"
              className="flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 hover:text-slate-900 hover:bg-slate-100/80 rounded-md cursor-pointer transition-colors"
            >
              <Settings className="size-3.5 text-slate-400" />
              <span>Pengaturan Akun</span>
            </Link>
          </DropdownMenuItem>

          <div className="px-2.5 py-1.5 flex items-center justify-between text-[11px] text-slate-500 select-none">
            <div className="flex items-center gap-1.5">
              {isSuperadmin ? (
                <ShieldCheck className="size-3.5 text-emerald-600 shrink-0" />
              ) : (
                <UserCheck className="size-3.5 text-sky-600 shrink-0" />
              )}
              <span className="truncate">Hak Akses:</span>
            </div>
            <span className="font-bold text-[9px] uppercase px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
              {role}
            </span>
          </div>
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="bg-slate-100 my-1" />

        {/* Tombol Logout Sesuai Shadcn */}
        <form action={logoutAction}>
          <DropdownMenuItem asChild>
            <button
              type="submit"
              className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 hover:text-rose-700 rounded-md cursor-pointer transition-colors"
            >
              <LogOut className="size-3.5 text-rose-600" />
              <span>Keluar dari Sistem</span>
            </button>
          </DropdownMenuItem>
        </form>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
