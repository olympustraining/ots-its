"use client";

import { UserRole } from "@/lib/auth/session";
import { Sidebar, SidebarContent, SidebarRail } from "@/components/ui/sidebar";
import { SidebarBrand } from "@/components/dashboard/SidebarBrand";
import { NavMain } from "@/components/dashboard/NavMain";
import { NavSoon } from "@/components/dashboard/NavSoon";
import { NavUser } from "@/components/dashboard/NavUser";
import {
  MAIN_NAV_ITEMS,
  SOON_NAV_ITEMS,
} from "@/components/dashboard/sidebar-nav-data";

interface AppSidebarProps {
  role: UserRole;
  userName?: string | null;
  username?: string | null;
  email?: string | null;
}

export function AppSidebar({
  role,
  userName,
  username,
  email,
}: AppSidebarProps) {
  return (
    <Sidebar collapsible="icon" className="border-r border-slate-200/80 bg-white">
      {/* 1. Header Brand Logo Resmi (Tinggi Presisi h-14, Rata dengan Navbar) */}
      <SidebarBrand href="/dashboard" />

      {/* 2. Konten Navigasi Modular: Menu Aktif & Modul Mendatang */}
      <SidebarContent className="px-2 py-2">
        <NavMain label="Dashboards" items={MAIN_NAV_ITEMS} />
        <NavSoon label="Segera Hadir" items={SOON_NAV_ITEMS} />
      </SidebarContent>

      {/* 3. Footer Profil Pengguna Modular */}
      <NavUser
        user={{
          name: userName,
          username,
          email,
        }}
        role={role}
      />

      {/* 4. Rail Resize / Collapse */}
      <SidebarRail />
    </Sidebar>
  );
}
