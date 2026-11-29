"use client";

import Link from "next/link";
import { UserRole } from "@/lib/auth/session";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserDropdownMenu } from "@/components/dashboard/UserDropdownMenu";
import { CommandMenu } from "@/components/dashboard/CommandMenu";
import {
  Bell,
  CheckCheck,
  Clock,
  Settings,
  Sun,
} from "lucide-react";

interface DashboardNavbarProps {
  role: UserRole;
  userName?: string | null;
  username?: string | null;
  phone?: string | null;
  email?: string | null;
}

export function DashboardNavbar({
  role,
  userName,
  username,
  phone,
  email,
}: DashboardNavbarProps) {
  return (
    <header className="sticky top-0 z-20 h-14 w-full bg-white border-b border-slate-200/80 px-3 sm:px-6 flex items-center justify-between gap-3 select-none">
      {/* ===================================================================== */}
      {/* 1. LEFT: SIDEBAR TRIGGER & GLOBAL SEARCH BAR (PERSIS SCREENSHOT)      */}
      {/* ===================================================================== */}
      <div className="flex items-center gap-3 min-w-0">
        <SidebarTrigger className="text-slate-600 hover:text-[#012A60] hover:bg-slate-100 transition-colors -ml-1" />
        <CommandMenu role={role} />
      </div>

      {/* ===================================================================== */}
      {/* 2. RIGHT: ACTION ICONS (NOTIF, THEME, SETTINGS) & AVATAR PROFILE      */}
      {/* ===================================================================== */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {/* Notifikasi Bell dengan Red Status Dot */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Notifikasi Sistem"
              className="relative p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors focus:outline-none"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white animate-pulse" />
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            className="w-80 bg-white border border-slate-200/80 shadow-lg rounded-lg p-1.5"
          >
            <DropdownMenuLabel className="p-2 pb-1.5 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900">Notifikasi</span>
              <Badge
                variant="secondary"
                className="text-[9px] px-1.5 py-0 h-4 bg-rose-50 text-rose-600 font-bold border-rose-200"
              >
                3 Baru
              </Badge>
            </DropdownMenuLabel>

            <DropdownMenuSeparator className="bg-slate-100 my-1" />

            <DropdownMenuGroup className="space-y-1">
              <DropdownMenuItem className="p-2 rounded-md hover:bg-slate-50 cursor-pointer flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-800 leading-tight">
                    Presensi Member Terverifikasi
                  </p>
                  <p className="text-[10px] text-slate-500 truncate mt-0.5">
                    Dimas Pratama &bull; Check-in FoundFit
                  </p>
                  <div className="flex items-center gap-1 text-[9px] text-slate-400 mt-1">
                    <Clock className="w-2.5 h-2.5" />
                    <span>5 menit lalu</span>
                  </div>
                </div>
              </DropdownMenuItem>

              <DropdownMenuItem className="p-2 rounded-md hover:bg-slate-50 cursor-pointer flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-sky-500 mt-1.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-800 leading-tight">
                    Peringatan Profil Medis
                  </p>
                  <p className="text-[10px] text-slate-500 truncate mt-0.5">
                    Siti Rahmawati [ASMA] membawa inhaler mandiri
                  </p>
                  <div className="flex items-center gap-1 text-[9px] text-slate-400 mt-1">
                    <Clock className="w-2.5 h-2.5" />
                    <span>25 menit lalu</span>
                  </div>
                </div>
              </DropdownMenuItem>
            </DropdownMenuGroup>

            <DropdownMenuSeparator className="bg-slate-100 my-1" />

            <div className="p-1">
              <button
                type="button"
                className="w-full py-1 text-center text-[10px] font-semibold text-slate-500 hover:text-[#012A60] transition-colors flex items-center justify-center gap-1"
              >
                <CheckCheck className="w-3 h-3" />
                <span>Tandai semua telah dibaca</span>
              </button>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Mode Terang Indicator Icon */}
        <button
          type="button"
          aria-label="Mode Terang Aktif"
          title="Mode Terang Aktif"
          className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors focus:outline-none"
        >
          <Sun className="w-4 h-4 text-amber-500" />
        </button>

        {/* Settings Quick Icon */}
        <Link
          href="/dashboard/settings"
          aria-label="Pengaturan"
          title="Pengaturan Sistem"
          className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors focus:outline-none"
        >
          <Settings className="w-4 h-4" />
        </Link>

        {/* User Profile Dropdown Button */}
        <UserDropdownMenu
          name={userName}
          username={username}
          role={role}
          phone={phone}
          email={email}
        />
      </div>
    </header>
  );
}
