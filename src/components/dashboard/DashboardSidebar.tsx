"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserRole } from "@/lib/auth/session";
import { getNavItemsForRole } from "@/components/dashboard/navigation-config";
import { DualBrandLogo } from "@/components/brand/DualBrandLogo";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { logoutAction } from "@/server/actions/auth.actions";
import { LogOut, ShieldAlert, Sparkles } from "lucide-react";

interface DashboardSidebarProps {
  role: UserRole;
  userName?: string | null;
  username?: string | null;
}

export function DashboardSidebar({
  role,
  userName,
  username,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const navItems = getNavItemsForRole(role);
  const isSuperadmin = role === "SUPERADMIN";
  const displayName = userName || username || "Pengguna";
  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

  return (
    <aside className="w-64 shrink-0 hidden lg:flex flex-col justify-between bg-white border-r border-slate-200/80 min-h-screen sticky top-0 z-30 select-none">
      {/* ===================================================================== */}
      {/* 1. BRAND HEADER & ROLE BADGE                                          */}
      {/* ===================================================================== */}
      <div>
        <div className="p-4 pt-5 pb-4 border-b border-slate-100 flex flex-col space-y-3">
          <DualBrandLogo size="sm" variant="light" href="/dashboard" />

          {/* Role Status Pill */}
          <div className="flex items-center justify-between px-2.5 py-1.5 rounded-md bg-slate-50 border border-slate-200/70">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[11px] font-semibold text-slate-700">
                Portal {isSuperadmin ? "Admin" : "Coach"}
              </span>
            </div>
            <Badge
              variant={isSuperadmin ? "default" : "secondary"}
              className={`text-[9px] px-1.5 py-0 h-4 font-bold uppercase tracking-wider ${
                isSuperadmin
                  ? "bg-[#012A60] text-white hover:bg-[#012A60]"
                  : "bg-sky-100 text-sky-800 border-sky-200 hover:bg-sky-100"
              }`}
            >
              {role}
            </Badge>
          </div>
        </div>

        {/* ===================================================================== */}
        {/* 2. NAVIGATION LINKS                                                   */}
        {/* ===================================================================== */}
        <nav className="p-3 space-y-1">
          <p className="px-3 pt-2 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Navigasi Utama
          </p>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition-all ${
                  isActive
                    ? "bg-sky-50 text-[#012A60] font-semibold shadow-xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive
                        ? "text-[#012A60]"
                        : "text-slate-400 group-hover:text-slate-600"
                    }`}
                  />
                  <span>{item.title}</span>
                </div>

                {item.badge && (
                  <span
                    className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase leading-none ${
                      item.badgeVariant === "destructive"
                        ? "bg-rose-100 text-rose-700 border border-rose-200"
                        : "bg-sky-100 text-sky-800 border border-sky-200"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* ===================================================================== */}
      {/* 3. FOOTER USER PROFILE & LOGOUT                                       */}
      {/* ===================================================================== */}
      <div className="p-3 border-t border-slate-100 space-y-2">
        <div className="flex items-center justify-between p-2 rounded-md bg-slate-50/80 border border-slate-200/60">
          <div className="flex items-center gap-2.5 min-w-0">
            <Avatar className="h-8 w-8 shrink-0 border border-slate-200 bg-[#012A60] text-white">
              <AvatarFallback className="bg-[#012A60] text-white text-xs font-bold">
                {initials || "U"}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-slate-800 truncate">
                {displayName}
              </p>
              <p className="text-[10px] text-slate-500 truncate">
                @{username || "user"}
              </p>
            </div>
          </div>

          <form action={logoutAction}>
            <button
              type="submit"
              title="Keluar dari Sistem"
              className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        <p className="text-[10px] text-center text-slate-400 font-medium">
          OTS-ITS &bull; Sport Science Hub
        </p>
      </div>
    </aside>
  );
}
