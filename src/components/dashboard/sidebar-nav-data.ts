import {
  LayoutDashboard,
  Users,
  UserCheck,
  ShieldCheck,
  CalendarDays,
  Clock,
  HeartPulse,
  Dumbbell,
  FileBarChart,
  Settings,
  LucideIcon,
} from "lucide-react";

export interface SubMenuItem {
  title: string;
  url: string;
  badge?: string;
}

export interface NavMainItem {
  title: string;
  url?: string;
  icon: LucideIcon;
  isActive?: boolean;
  items?: SubMenuItem[];
}

export interface NavSoonItem {
  title: string;
  icon: LucideIcon;
  badge?: string;
}

// =============================================================================
// Navigasi Utama Aktif (Dashboard & Manajemen)
// =============================================================================
export const MAIN_NAV_ITEMS: NavMainItem[] = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Manajemen",
    icon: Users,
    isActive: true,
    items: [
      {
        title: "Manajemen Member",
        url: "/dashboard/members",
      },
      {
        title: "Manajemen Coach",
        url: "/dashboard/coaches",
      },
      {
        title: "Manajemen Admin",
        url: "/dashboard/settings",
      },
    ],
  },
];

// =============================================================================
// Modul Fitur Mendatang (Segera Hadir / Soon)
// =============================================================================
export const SOON_NAV_ITEMS: NavSoonItem[] = [
  {
    title: "Jadwal & Fasilitas",
    icon: CalendarDays,
    badge: "Soon",
  },
  {
    title: "Sesi & Presensi QR",
    icon: Clock,
    badge: "Soon",
  },
  {
    title: "Pengujian Biometrik",
    icon: HeartPulse,
    badge: "Soon",
  },
  {
    title: "Program Tri-Pilar",
    icon: Dumbbell,
    badge: "Soon",
  },
  {
    title: "Laporan & Analitik",
    icon: FileBarChart,
    badge: "Soon",
  },
  {
    title: "Pengaturan Sistem",
    icon: Settings,
    badge: "Soon",
  },
];
