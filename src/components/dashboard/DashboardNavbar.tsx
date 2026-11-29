"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserRole } from "@/lib/auth/session";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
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
import { DASHBOARD_NAV_ITEMS } from "@/components/dashboard/navigation-config";
import {
  ChevronRight,
  Home,
  Search,
  Bell,
  CheckCheck,
  Clock,
  Sparkles,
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
  const pathname = usePathname();

  // Cari judul halaman aktif berdasarkan URL
  const currentItem = DASHBOARD_NAV_ITEMS.find((item) => {
    if (item.href === "/dashboard") {
      return pathname === "/dashboard";
    }
    return pathname.startsWith(item.href);
  });

  const currentPageTitle = currentItem?.title || "Dashboard";

  return (
    <header className="sticky top-0 z-20 h-14 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4 select-none">
      {/* ===================================================================== */}
      {/* 1. LEFT: OFFICIAL SHADCN SIDEBAR TRIGGER & BREADCRUMBS                */}
      {/* ===================================================================== */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* Official shadcn Sidebar Trigger (Desktop & Mobile) */}
        <SidebarTrigger className="text-slate-600 hover:text-[#012A60] hover:bg-slate-100 transition-colors -ml-1" />

        <Separator orientation="vertical" className="h-4 bg-slate-200" />

        {/* Dynamic Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-slate-500 font-medium"
        >
          <Link
            href="/dashboard"
            className="flex items-center gap-1 text-slate-400 hover:text-[#012A60] transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">OTS-ITS</span>
          </Link>

          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />

          <span className="text-[#012A60] font-semibold truncate max-w-[120px] sm:max-w-xs">
            {currentPageTitle}
          </span>
        </nav>
      </div>

      {/* ===================================================================== */}
      {/* 2. RIGHT: SEARCH, NOTIFIKASI, & PROFIL                                 */}
      {/* ===================================================================== */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        {/* A. SEARCH BAR RESPONSIF */}
        <div className="relative w-36 xs:w-48 sm:w-60 md:w-72 lg:w-80">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
          <Input
            type="search"
            placeholder="Cari atlet, member, jadwal..."
            className="w-full pl-8 pr-7 sm:pr-10 h-8 sm:h-9 text-xs bg-slate-50/90 border-slate-200/90 focus:bg-white focus:border-[#012A60] rounded-lg transition-colors placeholder:text-slate-400"
          />
          <kbd className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none hidden md:inline-flex h-4 select-none items-center gap-0.5 rounded border border-slate-200 bg-white px-1 font-mono text-[9px] font-medium text-slate-400">
            ⌘K
          </kbd>
        </div>

        {/* B. NOTIFIKASI DROPDOWN */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Notifikasi Sistem"
              className="relative p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors border border-slate-200/70 focus:outline-none focus:ring-2 focus:ring-[#012A60]/20 shrink-0"
            >
              <Bell className="w-4 h-4" />
              {/* Notif Indicator Badge */}
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF5A1F] ring-2 ring-white animate-pulse" />
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            className="w-80 bg-white border border-slate-200/80 shadow-lg rounded-xl p-1.5"
          >
            <DropdownMenuLabel className="p-2 pb-1.5 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900">Notifikasi</span>
              <Badge
                variant="secondary"
                className="text-[9px] px-1.5 py-0 h-4 bg-orange-100 text-[#FF5A1F] font-bold"
              >
                3 Baru
              </Badge>
            </DropdownMenuLabel>

            <DropdownMenuSeparator className="bg-slate-100 my-1" />

            <DropdownMenuGroup className="space-y-1">
              <DropdownMenuItem className="p-2 rounded-lg hover:bg-slate-50 cursor-pointer flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-800 leading-tight">
                    Presensi Member Terverifikasi
                  </p>
                  <p className="text-[10px] text-slate-500 truncate mt-0.5">
                    Dimas Pratama (OTS-1193D5F6) &bull; Check-in Gym
                  </p>
                  <div className="flex items-center gap-1 text-[9px] text-slate-400 mt-1">
                    <Clock className="w-2.5 h-2.5" />
                    <span>5 menit lalu</span>
                  </div>
                </div>
              </DropdownMenuItem>

              <DropdownMenuItem className="p-2 rounded-lg hover:bg-slate-50 cursor-pointer flex items-start gap-2.5">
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

              <DropdownMenuItem className="p-2 rounded-lg hover:bg-slate-50 cursor-pointer flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-800 leading-tight">
                    Jadwal FoundFit Siap Dimulai
                  </p>
                  <p className="text-[10px] text-slate-500 truncate mt-0.5">
                    Pukul 08:00 WIB di Area Strength Olympus
                  </p>
                  <div className="flex items-center gap-1 text-[9px] text-slate-400 mt-1">
                    <Clock className="w-2.5 h-2.5" />
                    <span>1 jam lalu</span>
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

        {/* C. USER PROFILE DROPDOWN */}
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
