"use client";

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
import { Badge } from "@/components/ui/badge";
import { LogOut, ShieldCheck, UserCheck, ChevronsUpDown, Phone, Mail } from "lucide-react";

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
  phone,
  email,
}: UserDropdownMenuProps) {
  const displayName = name || username || "Pengguna";

  // Ambil 2 huruf inisial nama
  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

  const isSuperadmin = role === "SUPERADMIN";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="flex items-center gap-2 p-1.5 pr-2 rounded-lg hover:bg-slate-100 transition-colors border border-slate-200/70 focus:outline-none focus:ring-2 focus:ring-[#012A60]/20"
        >
          <div className="relative shrink-0">
            <Avatar className="h-8 w-8 rounded-full border border-slate-200">
              <AvatarImage src="/images/avatars/user-avatar.png" alt={displayName} />
              <AvatarFallback className="rounded-full bg-[#012A60] text-white text-xs font-bold">
                {initials || "U"}
              </AvatarFallback>
            </Avatar>
            <span className="absolute bottom-0 right-0 size-2 rounded-full bg-emerald-500 ring-2 ring-white" />
          </div>

          <div className="hidden md:flex flex-col text-left">
            <span className="text-xs font-semibold text-slate-800 leading-tight truncate max-w-[130px]">
              {displayName}
            </span>
            <span className="text-[10px] text-slate-500 font-medium leading-none mt-0.5">
              {isSuperadmin ? "Super Admin" : "Coach Instruktur"}
            </span>
          </div>

          <ChevronsUpDown className="w-3.5 h-3.5 text-slate-400 hidden md:block shrink-0" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-64 bg-white border border-slate-200/80 shadow-lg rounded-md p-1.5"
      >
        <DropdownMenuLabel className="font-normal p-2 pb-1.5">
          <div className="flex flex-col space-y-1">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold text-slate-900 truncate">
                {displayName}
              </p>
              <Badge
                variant={isSuperadmin ? "default" : "secondary"}
                className={`text-[9px] px-1.5 py-0 h-4 font-semibold uppercase ${
                  isSuperadmin
                    ? "bg-[#012A60] text-white hover:bg-[#012A60]"
                    : "bg-sky-100 text-sky-800 border-sky-200 hover:bg-sky-100"
                }`}
              >
                {role}
              </Badge>
            </div>

            {username && (
              <p className="text-[11px] text-slate-500 font-mono">
                @{username}
              </p>
            )}
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator className="bg-slate-100 my-1" />

        {/* Informasi Kontak Sesi */}
        <DropdownMenuGroup className="px-2 py-1 text-[11px] text-slate-600 space-y-1">
          {phone && (
            <div className="flex items-center gap-2">
              <Phone className="w-3 h-3 text-slate-400 shrink-0" />
              <span className="truncate">{phone}</span>
            </div>
          )}
          {email && (
            <div className="flex items-center gap-2">
              <Mail className="w-3 h-3 text-slate-400 shrink-0" />
              <span className="truncate">{email}</span>
            </div>
          )}
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="bg-slate-100 my-1" />

        {/* Hak Akses Info */}
        <div className="px-2 py-1.5 text-[10px] text-slate-400 flex items-center gap-1.5">
          {isSuperadmin ? (
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          ) : (
            <UserCheck className="w-3.5 h-3.5 text-sky-600" />
          )}
          <span>
            {isSuperadmin
              ? "Hak akses penuh sistem & kontrol data"
              : "Hak akses pemantauan atlet & presensi"}
          </span>
        </div>

        <DropdownMenuSeparator className="bg-slate-100 my-1" />

        {/* Tombol Logout */}
        <form action={logoutAction}>
          <DropdownMenuItem asChild>
            <button
              type="submit"
              className="w-full flex items-center gap-2 px-2 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 hover:text-rose-700 rounded-md cursor-pointer transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar dari Sistem</span>
            </button>
          </DropdownMenuItem>
        </form>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
