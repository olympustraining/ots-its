"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserRole } from "@/lib/auth/session";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { UserDropdownMenu } from "@/components/dashboard/UserDropdownMenu";
import { DASHBOARD_NAV_ITEMS } from "@/components/dashboard/navigation-config";
import { ChevronRight, Home, Activity } from "lucide-react";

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
    <header className="sticky top-0 z-20 h-14 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between select-none">
      {/* ===================================================================== */}
      {/* 1. LEFT: OFFICIAL SHADCN SIDEBAR TRIGGER & BREADCRUMBS                */}
      {/* ===================================================================== */}
      <div className="flex items-center gap-3">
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

          <span className="text-[#012A60] font-semibold truncate max-w-[160px] sm:max-w-xs">
            {currentPageTitle}
          </span>
        </nav>
      </div>

      {/* ===================================================================== */}
      {/* 2. RIGHT: STATUS PILL & USER MENU                                    */}
      {/* ===================================================================== */}
      <div className="flex items-center gap-3">
        {/* Hub Status Tag (Desktop Only) */}
        <div className="hidden xl:flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-50 border border-slate-200/80 text-[11px] text-slate-600 font-medium">
          <Activity className="w-3.5 h-3.5 text-emerald-600" />
          <span>ITS Integrated Fitness Program</span>
        </div>

        {/* User Profile & Actions Dropdown */}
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
