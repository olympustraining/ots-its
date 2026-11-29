import {
  LayoutDashboard,
  Users,
  UserCog,
  CalendarDays,
  FileBarChart,
  Settings,
  Clock,
  HeartPulse,
  Activity,
  Dumbbell,
  LucideIcon,
} from "lucide-react";
import { UserRole } from "@/lib/auth/session";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
  badgeVariant?: "default" | "secondary" | "destructive" | "outline";
  roles: UserRole[];
  description?: string;
}

export const DASHBOARD_NAV_ITEMS: NavItem[] = [
  // =========================================================================
  // 1. Common / Beranda Operasional
  // =========================================================================
  {
    title: "Ringkasan",
    href: "/dashboard",
    icon: LayoutDashboard,
    roles: ["SUPERADMIN", "COACH"],
    description: "Pusat komando dan statistik performa",
  },

  // =========================================================================
  // 2. Navigasi Khusus SUPERADMIN
  // =========================================================================
  {
    title: "Data Member",
    href: "/dashboard/members",
    icon: Users,
    roles: ["SUPERADMIN"],
    description: "Direktori member & registrasi tertutup",
  },
  {
    title: "Tim Coach",
    href: "/dashboard/coaches",
    icon: UserCog,
    roles: ["SUPERADMIN"],
    description: "Instruktur gym & penugasan program",
  },
  {
    title: "Jadwal & Fasilitas",
    href: "/dashboard/schedule",
    icon: CalendarDays,
    roles: ["SUPERADMIN"],
    description: "Okupansi alat gym & jadwal kelas",
  },
  {
    title: "Laporan & Audit",
    href: "/dashboard/reports",
    icon: FileBarChart,
    roles: ["SUPERADMIN"],
    description: "Audit trail log & analitik sport science",
  },
  {
    title: "Pengaturan Sistem",
    href: "/dashboard/settings",
    icon: Settings,
    roles: ["SUPERADMIN"],
    description: "Konfigurasi kuota & parameter operasional",
  },

  // =========================================================================
  // 3. Navigasi Khusus COACH
  // =========================================================================
  {
    title: "Sesi & Presensi",
    href: "/dashboard/sessions",
    icon: Clock,
    badge: "Hari Ini",
    badgeVariant: "default",
    roles: ["COACH"],
    description: "Check-in atlet & absensi kelas aktif",
  },
  {
    title: "Atlet & Alert Medis",
    href: "/dashboard/athletes",
    icon: HeartPulse,
    badge: "Medis",
    badgeVariant: "destructive",
    roles: ["COACH"],
    description: "Data fisik atlet & riwayat medis khusus",
  },
  {
    title: "Pengujian Fisik",
    href: "/dashboard/assessments",
    icon: Activity,
    roles: ["COACH"],
    description: "Input VO2max, kekuatan, dan biometrik",
  },
  {
    title: "Program Latihan",
    href: "/dashboard/programs",
    icon: Dumbbell,
    roles: ["COACH"],
    description: "Pilar FoundFit, Zumba, dan Yoga",
  },
];

export function getNavItemsForRole(role: UserRole): NavItem[] {
  return DASHBOARD_NAV_ITEMS.filter((item) => item.roles.includes(role));
}
