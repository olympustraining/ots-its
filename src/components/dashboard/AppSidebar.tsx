"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserRole } from "@/lib/auth/session";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarMenuBadge,
  SidebarFooter,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  FileBarChart,
  Settings,
  Clock,
  HeartPulse,
  Activity,
  ChevronsUpDown,
  ChevronRight,
  LogOut,
  ShieldCheck,
  UserCheck,
  Sparkles,
  QrCode,
  Dumbbell,
  Bell,
  Kanban,
  FileText,
  MessageSquare,
  Share2,
  Mail,
  CheckSquare,
  Key,
  FolderClosed,
  LucideIcon,
} from "lucide-react";

interface SubNavItem {
  title: string;
  url: string;
}

interface NavCollapsibleItem {
  title: string;
  icon: LucideIcon;
  isActive?: boolean;
  items: SubNavItem[];
}

interface AppSidebarProps {
  role: UserRole;
  userName?: string | null;
  username?: string | null;
  email?: string | null;
}

export function AppSidebar({ role, userName, username, email }: AppSidebarProps) {
  const pathname = usePathname();
  const isSuperadmin = role === "SUPERADMIN";
  const displayName = userName || username || "Pengguna";
  const userEmail = email || `${username ? `@${username}` : "admin@its.ac.id"}`;

  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

  // =========================================================================
  // 1. Group "Dashboards": Menu Navigasi Hierarki
  // =========================================================================
  const dashboardNavItems: NavCollapsibleItem[] = [
    {
      title: "Manajemen Proyek",
      icon: LayoutDashboard,
      isActive: true,
      items: [
        { title: "Dashboard Utama", url: "/dashboard" },
        { title: "Daftar Aktivitas", url: "/dashboard/schedule" },
      ],
    },
    {
      title: "Data Member & Atlet",
      icon: Users,
      isActive:
        pathname.startsWith("/dashboard/members") ||
        pathname.startsWith("/dashboard/athletes"),
      items: [
        { title: "Direktori Anggota", url: "/dashboard/members" },
        { title: "Pemeriksaan Medis", url: "/dashboard/athletes" },
      ],
    },
    {
      title: "Instruktur & Fasilitas",
      icon: CalendarDays,
      isActive:
        pathname.startsWith("/dashboard/coaches") ||
        pathname.startsWith("/dashboard/sessions"),
      items: [
        { title: "Tim Coach & Pelatih", url: "/dashboard/coaches" },
        { title: "Sesi Latihan Gym", url: "/dashboard/sessions" },
      ],
    },
    {
      title: "Sport Science Hub",
      icon: Activity,
      isActive:
        pathname.startsWith("/dashboard/physical-tests") ||
        pathname.startsWith("/dashboard/programs"),
      items: [
        { title: "Uji Fisik & VO2max", url: "/dashboard/physical-tests" },
        { title: "Program Tri-Pilar", url: "/dashboard/programs" },
      ],
    },
    {
      title: "Laporan & Audit",
      icon: FileBarChart,
      isActive: pathname.startsWith("/dashboard/reports"),
      items: [
        { title: "Analisis Performa", url: "/dashboard/reports" },
        { title: "Audit Log Sistem", url: "/dashboard/reports" },
      ],
    },
  ];

  // =========================================================================
  // 2. Group "Apps / Modul Cepat" (Sesuai Referensi Gambar)
  // =========================================================================
  const appNavItems = [
    { title: "Kanban Presensi", icon: Kanban, badge: null, href: "/dashboard/schedule" },
    { title: "Catatan Medis", icon: FileText, badge: "8", href: "/dashboard/athletes" },
    { title: "Konsultasi Atlet", icon: MessageSquare, badge: "5", href: "/dashboard" },
    { title: "Media & Event", icon: Share2, badge: "New", badgeColor: "text-emerald-700 bg-emerald-50 border-emerald-200", href: "/dashboard" },
    { title: "Pengumuman Mail", icon: Mail, badge: null, href: "/dashboard" },
    { title: "Checklist Harian", icon: CheckSquare, badge: null, href: "/dashboard/schedule" },
    { title: "Jadwal Kalender", icon: CalendarDays, badge: null, href: "/dashboard/schedule" },
    { title: "Berkas Latihan", icon: FolderClosed, badge: "New", badgeColor: "text-emerald-700 bg-emerald-50 border-emerald-200", href: "/dashboard" },
    { title: "Konfigurasi Kuota", icon: Key, badge: null, href: "/dashboard/settings" },
  ];

  return (
    <Sidebar collapsible="icon" className="border-r border-slate-200/80 bg-white">
      {/* ===================================================================== */}
      {/* 1. SIDEBAR HEADER: WORKSPACE SWITCHER                                 */}
      {/* ===================================================================== */}
      <SidebarHeader className="p-3 border-b border-slate-100">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="data-[state=open]:bg-slate-100 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-[#012A60] text-white shadow-xs shrink-0">
                    <Image
                      src="/images/logos/its-fitness-program-emblem.webp"
                      alt="ITS Integrated Fitness"
                      width={22}
                      height={22}
                      className="w-5 h-5 object-contain"
                      priority
                    />
                  </div>

                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-bold text-slate-900">
                      ITS Fitness Hub
                    </span>
                    <span className="truncate text-xs text-slate-500">
                      Enterprise Suite
                    </span>
                  </div>

                  <ChevronsUpDown className="ml-auto size-4 text-slate-400" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                className="w-60 rounded-lg bg-white border border-slate-200/80 shadow-lg p-1.5"
                align="start"
                side="bottom"
                sideOffset={4}
              >
                <DropdownMenuLabel className="text-xs text-slate-500 font-semibold px-2 py-1">
                  Program & Workspace
                </DropdownMenuLabel>
                <DropdownMenuItem className="gap-2 p-2 cursor-pointer rounded-md hover:bg-slate-50">
                  <div className="flex size-6 items-center justify-center rounded-md border bg-[#012A60]">
                    <Image
                      src="/images/logos/its-fitness-program-emblem.webp"
                      alt="ITS"
                      width={16}
                      height={16}
                      className="w-3.5 h-3.5 object-contain"
                    />
                  </div>
                  <div className="text-xs font-semibold text-slate-900">
                    ITS Integrated Fitness
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem className="gap-2 p-2 cursor-pointer rounded-md hover:bg-slate-50">
                  <div className="flex size-6 items-center justify-center rounded-md border bg-[#FF5A1F] text-white font-bold text-[9px]">
                    OTS
                  </div>
                  <div className="text-xs font-semibold text-slate-900">
                    Olympus Training System
                  </div>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* ===================================================================== */}
      {/* 2. SIDEBAR CONTENT: 2 GROUPS (DASHBOARDS & APPS)                     */}
      {/* ===================================================================== */}
      <SidebarContent className="px-2 py-2">
        {/* GROUP 1: DASHBOARDS */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-1">
            Dashboards
          </SidebarGroupLabel>
          <SidebarMenu className="space-y-0.5">
            {/* Direct Dashboard Item */}
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === "/dashboard"}
                tooltip="Default Dashboard"
                className="text-xs font-medium"
              >
                <Link href="/dashboard">
                  <LayoutDashboard className="w-4 h-4 text-slate-500" />
                  <span>Default Dashboard</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            {/* Collapsible Sections with Indented Submenus */}
            {dashboardNavItems.map((item) => (
              <Collapsible
                key={item.title}
                asChild
                defaultOpen={item.isActive}
                className="group/collapsible"
              >
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton tooltip={item.title} className="text-xs font-medium">
                      {item.icon && <item.icon className="w-4 h-4 text-slate-500" />}
                      <span>{item.title}</span>
                      <ChevronRight className="ml-auto size-3.5 text-slate-400 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub className="border-l border-slate-200/80 ml-3.5 px-2.5">
                      {item.items?.map((subItem) => {
                        const isSubActive = pathname === subItem.url;
                        return (
                          <SidebarMenuSubItem key={subItem.title}>
                            <SidebarMenuSubButton asChild isActive={isSubActive} className="text-xs">
                              <Link href={subItem.url}>
                                <span>{subItem.title}</span>
                              </Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        );
                      })}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        {/* GROUP 2: APPS / FITUR MODUL (PERSIS GAMBAR REFERENSI) */}
        <SidebarGroup className="mt-3">
          <SidebarGroupLabel className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-1">
            Apps & Fitur
          </SidebarGroupLabel>
          <SidebarMenu className="space-y-0.5">
            {appNavItems.map((app) => {
              const AppIcon = app.icon;
              return (
                <SidebarMenuItem key={app.title}>
                  <SidebarMenuButton asChild tooltip={app.title} className="text-xs font-medium text-slate-600 hover:text-slate-900">
                    <Link href={app.href} className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-2">
                        <AppIcon className="w-4 h-4 text-slate-400" />
                        <span>{app.title}</span>
                      </div>
                      {app.badge && (
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full border ${
                            app.badgeColor || "text-slate-600 bg-slate-100 border-slate-200"
                          }`}
                        >
                          {app.badge}
                        </span>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      {/* ===================================================================== */}
      {/* 3. SIDEBAR FOOTER: USER CARD DENGAN AVATAR CIRCULAR & MENU LOGOUT     */}
      {/* ===================================================================== */}
      <SidebarFooter className="p-2 border-t border-slate-100">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="data-[state=open]:bg-slate-100 hover:bg-slate-50 transition-colors p-1.5"
                >
                  <div className="relative shrink-0">
                    <Avatar className="h-8 w-8 rounded-full border border-slate-200">
                      <AvatarImage
                        src="/images/avatars/user-avatar.png"
                        alt={displayName}
                      />
                      <AvatarFallback className="rounded-full bg-[#012A60] text-white text-xs font-bold">
                        {initials || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <span className="absolute bottom-0 right-0 size-2 rounded-full bg-emerald-500 ring-2 ring-white" />
                  </div>

                  <div className="grid flex-1 text-left text-xs leading-tight">
                    <span className="truncate font-semibold text-slate-900">
                      {displayName}
                    </span>
                    <span className="truncate text-[10px] text-slate-500">
                      {userEmail}
                    </span>
                  </div>

                  <ChevronsUpDown className="ml-auto size-4 text-slate-400" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                className="w-64 rounded-lg bg-white border border-slate-200/80 shadow-lg p-1.5"
                side="bottom"
                align="end"
                sideOffset={4}
              >
                <DropdownMenuLabel className="p-2 font-normal">
                  <div className="flex items-center gap-2 text-left">
                    <Avatar className="h-8 w-8 rounded-full border border-slate-200">
                      <AvatarImage
                        src="/images/avatars/user-avatar.png"
                        alt={displayName}
                      />
                      <AvatarFallback className="rounded-full bg-[#012A60] text-white text-xs font-bold">
                        {initials || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 text-left text-xs leading-tight">
                      <span className="truncate font-bold text-slate-900">
                        {displayName}
                      </span>
                      <span className="truncate text-[10px] text-slate-500">
                        {userEmail}
                      </span>
                    </div>
                  </div>
                </DropdownMenuLabel>

                <DropdownMenuSeparator className="bg-slate-100 my-1" />

                <DropdownMenuGroup>
                  <DropdownMenuItem className="gap-2 text-xs py-1.5">
                    <Sparkles className="size-3.5 text-amber-500" />
                    <span>Role Akses: {role}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="gap-2 text-xs py-1.5">
                    {isSuperadmin ? (
                      <ShieldCheck className="size-3.5 text-emerald-600" />
                    ) : (
                      <UserCheck className="size-3.5 text-sky-600" />
                    )}
                    <span>
                      {isSuperadmin ? "Administrator Penuh" : "Coach Instruktur"}
                    </span>
                  </DropdownMenuItem>
                </DropdownMenuGroup>

                <DropdownMenuSeparator className="bg-slate-100 my-1" />

                <form action={logoutAction}>
                  <DropdownMenuItem asChild>
                    <button
                      type="submit"
                      className="w-full flex items-center gap-2 px-2 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 hover:text-rose-700 rounded-md cursor-pointer transition-colors"
                    >
                      <LogOut className="size-3.5" />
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
