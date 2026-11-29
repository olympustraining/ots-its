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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { logoutAction } from "@/server/actions/auth.actions";
import { LogOut, ChevronsUpDown, ShieldCheck, UserCheck } from "lucide-react";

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
      {/* 1. SIDEBAR HEADER: LOGO RESMI ITS INTEGRATED FITNESS PROGRAM          */}
      {/* ===================================================================== */}
      <SidebarHeader className="p-3.5 pb-3 border-b border-slate-100">
        <Link
          href="/dashboard"
          className="flex items-center px-1 py-1 rounded-md transition-opacity hover:opacity-95"
        >
          {/* Tampilan saat Sidebar Collapsed (Ikon/Emblem Atletik Dinamis) */}
          <div className="hidden group-data-[collapsible=icon]:flex items-center justify-center w-full py-0.5">
            <Image
              src="/images/logos/its-fitness-program-emblem.webp"
              alt="ITS Integrated Fitness Program"
              width={32}
              height={32}
              className="w-7 h-7 object-contain drop-shadow-xs"
              priority
            />
          </div>

          {/* Tampilan saat Sidebar Expanded (Logo Resmi ITS Integrated Fitness Program) */}
          <div className="flex items-center group-data-[collapsible=icon]:hidden">
            <Image
              src="/images/logos/its-fitness-program-logo.webp"
              alt="ITS Integrated Fitness Program"
              width={200}
              height={62}
              className="h-10 w-auto object-contain drop-shadow-xs"
              priority
            />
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
      {/* 3. SIDEBAR FOOTER: OFFICIAL SHADCN NAVUSER (AVATAR + DROPDOWN)        */}
      {/* ===================================================================== */}
      <SidebarFooter className="p-2 border-t border-slate-100">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="data-[state=open]:bg-slate-100 data-[state=open]:text-slate-900 hover:bg-slate-50 transition-colors rounded-md p-1.5"
                >
                  <Avatar className="h-8 w-8 rounded-md border border-slate-200 bg-[#012A60] text-white shrink-0">
                    <AvatarFallback className="rounded-md bg-[#012A60] text-white text-xs font-bold">
                      {initials || "U"}
                    </AvatarFallback>
                  </Avatar>

                  <div className="grid flex-1 text-left text-xs leading-tight group-data-[collapsible=icon]:hidden">
                    <span className="truncate font-semibold text-slate-800">
                      {displayName}
                    </span>
                    <span className="truncate text-[10px] text-slate-500">
                      @{username || "user"}
                    </span>
                  </div>

                  <ChevronsUpDown className="ml-auto size-4 text-slate-400 group-data-[collapsible=icon]:hidden" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                className="w-64 rounded-md bg-white border border-slate-200/80 shadow-lg p-1.5"
                side="right"
                align="end"
                sideOffset={8}
              >
                <DropdownMenuLabel className="p-2 font-normal">
                  <div className="flex items-center gap-2.5">
                    <Avatar className="h-8 w-8 rounded-md border border-slate-200 bg-[#012A60] text-white shrink-0">
                      <AvatarFallback className="rounded-md bg-[#012A60] text-white text-xs font-bold">
                        {initials || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 text-left text-xs leading-tight">
                      <span className="truncate font-bold text-slate-900">
                        {displayName}
                      </span>
                      <span className="truncate text-[10px] text-slate-500">
                        @{username || "user"}
                      </span>
                    </div>
                    <Badge
                      variant={isSuperadmin ? "default" : "secondary"}
                      className={`text-[9px] px-1.5 py-0 h-4 font-bold uppercase ${
                        isSuperadmin
                          ? "bg-[#012A60] text-white"
                          : "bg-sky-100 text-sky-800 border-sky-300"
                      }`}
                    >
                      {role}
                    </Badge>
                  </div>
                </DropdownMenuLabel>

                <DropdownMenuSeparator className="bg-slate-100 my-1" />

                <DropdownMenuGroup className="px-1 py-0.5">
                  <div className="px-2 py-1.5 text-[10px] text-slate-500 flex items-center gap-2">
                    {isSuperadmin ? (
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    ) : (
                      <UserCheck className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                    )}
                    <span className="truncate">
                      {isSuperadmin
                        ? "Hak akses penuh Administrator"
                        : "Hak akses pemantauan Coach"}
                    </span>
                  </div>
                </DropdownMenuGroup>

                <DropdownMenuSeparator className="bg-slate-100 my-1" />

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
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      {/* Resize / Collapse Rail */}
      <SidebarRail />
    </Sidebar>
  );
}
