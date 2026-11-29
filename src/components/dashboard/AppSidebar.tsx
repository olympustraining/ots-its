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
  // Menu Navigation Tree Sesuai Desain Kanonik shadcn/ui
  // =========================================================================
  const superadminNavItems: NavCollapsibleItem[] = [
    {
      title: "Manajemen Atlet",
      icon: Users,
      isActive:
        pathname.startsWith("/dashboard/members") ||
        pathname.startsWith("/dashboard/athletes"),
      items: [
        { title: "Data Member", url: "/dashboard/members" },
        { title: "Alert & Profil Medis", url: "/dashboard/athletes" },
      ],
    },
    {
      title: "Fasilitas & Jadwal",
      icon: CalendarDays,
      isActive:
        pathname.startsWith("/dashboard/schedule") ||
        pathname.startsWith("/dashboard/coaches"),
      items: [
        { title: "Jadwal & Okupansi Gym", url: "/dashboard/schedule" },
        { title: "Tim Instruktur Coach", url: "/dashboard/coaches" },
      ],
    },
    {
      title: "Sport Science Hub",
      icon: Activity,
      isActive:
        pathname.startsWith("/dashboard/physical-tests") ||
        pathname.startsWith("/dashboard/programs") ||
        pathname.startsWith("/dashboard/reports"),
      items: [
        { title: "Pengujian Biometrik", url: "/dashboard/physical-tests" },
        { title: "Program Tri-Pilar OTS", url: "/dashboard/programs" },
        { title: "Laporan & Analitik", url: "/dashboard/reports" },
      ],
    },
    {
      title: "Pengaturan Sistem",
      icon: Settings,
      isActive: pathname.startsWith("/dashboard/settings"),
      items: [
        { title: "Konfigurasi Kuota", url: "/dashboard/settings" },
        { title: "Audit Trail Log", url: "/dashboard/reports" },
      ],
    },
  ];

  const coachNavItems: NavCollapsibleItem[] = [
    {
      title: "Sesi & Presensi",
      icon: Clock,
      isActive:
        pathname.startsWith("/dashboard/sessions") ||
        pathname.startsWith("/dashboard/schedule"),
      items: [
        { title: "Sesi Latihan Aktif", url: "/dashboard/sessions" },
        { title: "Jadwal Gym Hari Ini", url: "/dashboard/schedule" },
      ],
    },
    {
      title: "Atlet & Medis",
      icon: HeartPulse,
      isActive:
        pathname.startsWith("/dashboard/athletes") ||
        pathname.startsWith("/dashboard/members"),
      items: [
        { title: "Daftar Atlet Binaan", url: "/dashboard/athletes" },
        { title: "Data Profil Member", url: "/dashboard/members" },
      ],
    },
    {
      title: "Sport Science",
      icon: Activity,
      isActive:
        pathname.startsWith("/dashboard/physical-tests") ||
        pathname.startsWith("/dashboard/programs"),
      items: [
        { title: "Uji Fisik & VO2max", url: "/dashboard/physical-tests" },
        { title: "Program Tri-Pilar OTS", url: "/dashboard/programs" },
      ],
    },
    {
      title: "Laporan & Evaluasi",
      icon: FileBarChart,
      isActive: pathname.startsWith("/dashboard/reports"),
      items: [
        { title: "Analitik Kemajuan", url: "/dashboard/reports" },
      ],
    },
  ];

  const navItems = isSuperadmin ? superadminNavItems : coachNavItems;

  return (
    <Sidebar collapsible="icon" className="border-r border-slate-200/80 bg-white">
      {/* ===================================================================== */}
      {/* 1. SIDEBAR HEADER: TEAM / WORKSPACE SWITCHER (PERSIS SHADCN UI)       */}
      {/* ===================================================================== */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                >
                  {/* Logo Container Persegi Membulat Berlatar Navy */}
                  <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-[#012A60] text-sidebar-primary-foreground shadow-xs shrink-0">
                    <Image
                      src="/images/logos/its-fitness-program-emblem.webp"
                      alt="ITS Integrated Fitness"
                      width={22}
                      height={22}
                      className="w-5 h-5 object-contain"
                      priority
                    />
                  </div>

                  {/* Judul & Kategori Organisasi */}
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-semibold text-slate-900">
                      ITS Integrated Fitness
                    </span>
                    <span className="truncate text-xs text-slate-500">
                      Enterprise
                    </span>
                  </div>

                  <ChevronsUpDown className="ml-auto size-4 text-slate-400" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
                align="start"
                side="bottom"
                sideOffset={4}
              >
                <DropdownMenuLabel className="text-xs text-slate-500">
                  Workspace & Program
                </DropdownMenuLabel>
                <DropdownMenuItem className="gap-2 p-2 cursor-pointer">
                  <div className="flex size-6 items-center justify-center rounded-sm border bg-[#012A60]">
                    <Image
                      src="/images/logos/its-fitness-program-emblem.webp"
                      alt="ITS"
                      width={16}
                      height={16}
                      className="w-3.5 h-3.5 object-contain"
                    />
                  </div>
                  <div className="font-medium text-slate-900">
                    ITS Integrated Fitness
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem className="gap-2 p-2 cursor-pointer">
                  <div className="flex size-6 items-center justify-center rounded-sm border bg-[#FF5A1F] text-white font-bold text-[9px]">
                    OTS
                  </div>
                  <div className="font-medium text-slate-900">
                    Olympus Training System
                  </div>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* ===================================================================== */}
      {/* 2. SIDEBAR CONTENT: PLATFORM GROUP DENGAN SUBMENU COLLAPSIBLE SHADCN  */}
      {/* ===================================================================== */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarMenu>
            {/* Direct Menu Item: Ringkasan / Dashboard */}
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === "/dashboard"}
                tooltip="Ringkasan"
              >
                <Link href="/dashboard">
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Ringkasan</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>

            {/* Collapsible Menu Items with Indented Sub-items & Vertical Border Guide */}
            {navItems.map((item) => (
              <Collapsible
                key={item.title}
                asChild
                defaultOpen={item.isActive}
                className="group/collapsible"
              >
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton tooltip={item.title}>
                      {item.icon && <item.icon className="w-4 h-4" />}
                      <span>{item.title}</span>
                      <ChevronRight className="ml-auto size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {item.items?.map((subItem) => {
                        const isSubActive = pathname === subItem.url;
                        return (
                          <SidebarMenuSubItem key={subItem.title}>
                            <SidebarMenuSubButton asChild isActive={isSubActive}>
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
      </SidebarContent>

      {/* ===================================================================== */}
      {/* 3. SIDEBAR FOOTER: NAVUSER DENGAN CIRCULAR AVATAR & STATUS INDICATOR  */}
      {/* ===================================================================== */}
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                >
                  {/* Circular Avatar dengan Online Dot Indicator Sesuai Shadcn Docs */}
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

                  {/* Username & Email / Handle */}
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-semibold text-slate-900">
                      {displayName}
                    </span>
                    <span className="truncate text-xs text-slate-500">
                      {userEmail}
                    </span>
                  </div>

                  <ChevronsUpDown className="ml-auto size-4 text-slate-400" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
                side="bottom"
                align="end"
                sideOffset={4}
              >
                <DropdownMenuLabel className="p-0 font-normal">
                  <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                    <Avatar className="h-8 w-8 rounded-full border border-slate-200">
                      <AvatarImage
                        src="/images/avatars/user-avatar.png"
                        alt={displayName}
                      />
                      <AvatarFallback className="rounded-full bg-[#012A60] text-white text-xs font-bold">
                        {initials || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-semibold text-slate-900">
                        {displayName}
                      </span>
                      <span className="truncate text-xs text-slate-500">
                        {userEmail}
                      </span>
                    </div>
                  </div>
                </DropdownMenuLabel>

                <DropdownMenuSeparator />

                <DropdownMenuGroup>
                  <DropdownMenuItem className="gap-2 text-xs">
                    <Sparkles className="size-4 text-amber-500" />
                    <span>Role Akses: {role}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="gap-2 text-xs">
                    {isSuperadmin ? (
                      <ShieldCheck className="size-4 text-emerald-600" />
                    ) : (
                      <UserCheck className="size-4 text-sky-600" />
                    )}
                    <span>
                      {isSuperadmin ? "Admin Penuh" : "Coach Instruktur"}
                    </span>
                  </DropdownMenuItem>
                </DropdownMenuGroup>

                <DropdownMenuSeparator />

                <form action={logoutAction}>
                  <DropdownMenuItem asChild>
                    <button
                      type="submit"
                      className="w-full flex items-center gap-2 px-2 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 hover:text-rose-700 cursor-pointer transition-colors"
                    >
                      <LogOut className="size-4" />
                      <span>Log out</span>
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
