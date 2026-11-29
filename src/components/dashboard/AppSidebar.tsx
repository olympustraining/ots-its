"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserRole } from "@/lib/auth/session";
import { getNavItemsForRole } from "@/components/dashboard/navigation-config";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuBadge,
  SidebarFooter,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { logoutAction } from "@/server/actions/auth.actions";
import { LogOut } from "lucide-react";

interface AppSidebarProps {
  role: UserRole;
  userName?: string | null;
  username?: string | null;
}

export function AppSidebar({ role, userName, username }: AppSidebarProps) {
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
    <Sidebar collapsible="icon" className="border-r border-slate-200/80 bg-white">
      {/* ===================================================================== */}
      {/* 1. SIDEBAR HEADER: ELEGAN & PROPORSI RAPI (TIDAK CRAMPED)             */}
      {/* ===================================================================== */}
      <SidebarHeader className="p-3.5 pb-3 border-b border-slate-100">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 px-1 py-1 rounded-xl transition-opacity hover:opacity-95"
        >
          {/* Twin Emblem Badges (ITS & Olympus) */}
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
                alt="Logo Olympus Training"
                width={24}
                height={24}
                className="object-contain rounded-full"
                priority
              />
            </div>
          </div>

          {/* Title & Organization Text (Clean & Compact) */}
          <div className="flex flex-col min-w-0 text-left group-data-[collapsible=icon]:hidden">
            <span className="text-xs font-black tracking-tight text-[#012A60] truncate leading-tight">
              ITS Integrated Fitness
            </span>
            <span className="text-[10px] text-slate-500 font-semibold tracking-tight truncate leading-tight mt-0.5">
              Sport Science &bull; Olympus
            </span>
          </div>
        </Link>

        {/* Status Role Pill (Hanya saat sidebar expanded) */}
        <div className="mt-2.5 mx-0.5 px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200/70 flex items-center justify-between group-data-[collapsible=icon]:hidden">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <span className="text-[11px] font-semibold text-slate-700 truncate">
              {isSuperadmin ? "Portal Admin" : "Portal Coach"}
            </span>
          </div>
          <Badge
            variant={isSuperadmin ? "default" : "secondary"}
            className={`text-[9px] px-1.5 py-0 h-4 font-bold uppercase tracking-wider shrink-0 ${
              isSuperadmin
                ? "bg-[#012A60] text-white hover:bg-[#012A60]"
                : "bg-sky-100 text-sky-800 border-sky-300 hover:bg-sky-100"
            }`}
          >
            {role}
          </Badge>
        </div>
      </SidebarHeader>

      {/* ===================================================================== */}
      {/* 2. SIDEBAR CONTENT: MENU NAVIGASI SHADCN RESMI                        */}
      {/* ===================================================================== */}
      <SidebarContent className="px-2 py-2">
        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-1">
            Navigasi Utama
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/dashboard" && pathname.startsWith(item.href));

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={item.title}
                      className={`h-9 px-2.5 rounded-lg text-xs font-medium transition-colors ${
                        isActive
                          ? "bg-sky-50 text-[#012A60] font-bold shadow-xs hover:bg-sky-50 hover:text-[#012A60]"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
                      }`}
                    >
                      <Link href={item.href} className="flex items-center gap-2.5 w-full">
                        <Icon
                          className={`w-4 h-4 shrink-0 transition-colors ${
                            isActive ? "text-[#012A60]" : "text-slate-400"
                          }`}
                        />
                        <span className="truncate">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>

                    {item.badge && (
                      <SidebarMenuBadge
                        className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase leading-none ${
                          item.badgeVariant === "destructive"
                            ? "bg-rose-100 text-rose-700 border border-rose-200"
                            : "bg-sky-100 text-sky-800 border border-sky-200"
                        }`}
                      >
                        {item.badge}
                      </SidebarMenuBadge>
                    )}
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* ===================================================================== */}
      {/* 3. SIDEBAR FOOTER: USER CARD & LOGOUT SHADCN                          */}
      {/* ===================================================================== */}
      <SidebarFooter className="p-3 border-t border-slate-100">
        <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50/90 border border-slate-200/70 group-data-[collapsible=icon]:p-1 group-data-[collapsible=icon]:justify-center">
          <div className="flex items-center gap-2.5 min-w-0">
            <Avatar className="h-8 w-8 shrink-0 border border-slate-200 bg-[#012A60] text-white">
              <AvatarFallback className="bg-[#012A60] text-white text-xs font-bold">
                {initials || "U"}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
              <p className="text-xs font-semibold text-slate-800 truncate">
                {displayName}
              </p>
              <p className="text-[10px] text-slate-500 truncate">
                @{username || "user"}
              </p>
            </div>
          </div>

          <form action={logoutAction} className="group-data-[collapsible=icon]:hidden">
            <button
              type="submit"
              title="Keluar dari Sistem"
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </SidebarFooter>

      {/* Resize / Collapse Rail */}
      <SidebarRail />
    </Sidebar>
  );
}
