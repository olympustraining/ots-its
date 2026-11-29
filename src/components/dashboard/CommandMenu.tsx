"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { UserRole } from "@/lib/auth/session";
import { getNavItemsForRole } from "@/components/dashboard/navigation-config";
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
} from "@/components/ui/command";
import { logoutAction } from "@/server/actions/auth.actions";
import {
  Search,
  UserPlus,
  ClipboardPlus,
  QrCode,
  LogOut,
  User,
  Sparkles,
} from "lucide-react";

interface CommandMenuProps {
  role: UserRole;
}

export function CommandMenu({ role }: CommandMenuProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const navItems = getNavItemsForRole(role);

  // Listener shortcut keyboard: Cmd+K (Mac) atau Ctrl+K (Windows)
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  // Handler navigasi dan tutup dialog
  const runCommand = useCallback((command: () => void) => {
    setOpen(false);
    command();
  }, []);

  return (
    <>
      {/* Tombol Pemicu Pencarian di Navbar (Sesuai Desain shadcn UI) */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="relative flex items-center justify-between w-36 xs:w-48 sm:w-60 md:w-72 lg:w-80 h-8 sm:h-9 px-3 text-xs bg-slate-50/90 hover:bg-slate-100 hover:border-slate-300 border border-slate-200/90 rounded-md transition-colors text-slate-500 shadow-2xs group focus:outline-none focus:ring-2 focus:ring-[#012A60]/20"
        aria-label="Pencarian cepat (Cmd+K)"
      >
        <div className="flex items-center gap-2 min-w-0">
          <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 transition-colors shrink-0" />
          <span className="truncate hidden sm:inline text-slate-400 group-hover:text-slate-600">
            Cari menu, atlet, jadwal...
          </span>
          <span className="truncate sm:hidden text-slate-400">
            Cari...
          </span>
        </div>

        <kbd className="pointer-events-none hidden md:inline-flex h-4 select-none items-center gap-0.5 rounded border border-slate-200 bg-white px-1.5 font-mono text-[9px] font-semibold text-slate-500 shadow-xs">
          <span className="text-[10px]">⌘</span>K
        </kbd>
      </button>

      {/* Dialog Command Resmi shadcn/ui */}
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Ketik perintah atau cari menu navigasi..." />
        
        <CommandList className="max-h-80 p-1">
          <CommandEmpty className="py-6 text-center text-xs text-slate-500">
            Tidak ada menu atau aksi yang cocok.
          </CommandEmpty>

          {/* Group 1: Menu Navigasi Sesuai Role */}
          <CommandGroup heading="Navigasi Menu Utama">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <CommandItem
                  key={item.href}
                  value={item.title}
                  onSelect={() => runCommand(() => router.push(item.href))}
                  className="flex items-center justify-between py-2 px-2.5 rounded-md text-xs cursor-pointer hover:bg-slate-100 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-slate-500" />
                    <span className="font-medium text-slate-800">{item.title}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase bg-sky-100 text-sky-800 border border-sky-200">
                      {item.badge}
                    </span>
                  )}
                </CommandItem>
              );
            })}
          </CommandGroup>

          <CommandSeparator className="my-1 bg-slate-100" />

          {/* Group 2: Aksi Cepat / Quick Actions */}
          <CommandGroup heading="Aksi Cepat">
            <CommandItem
              value="Tambah Member Atlet Baru"
              onSelect={() => runCommand(() => router.push("/dashboard/members"))}
              className="flex items-center gap-2.5 py-2 px-2.5 rounded-md text-xs cursor-pointer hover:bg-slate-100 transition-colors"
            >
              <UserPlus className="w-4 h-4 text-emerald-600" />
              <span>Daftarkan Anggota Baru</span>
            </CommandItem>

            <CommandItem
              value="Input Uji Tes Fisik Biometrik"
              onSelect={() => runCommand(() => router.push("/dashboard/physical-tests"))}
              className="flex items-center gap-2.5 py-2 px-2.5 rounded-md text-xs cursor-pointer hover:bg-slate-100 transition-colors"
            >
              <ClipboardPlus className="w-4 h-4 text-sky-600" />
              <span>Input Pengujian Fisik Atlet</span>
            </CommandItem>

            <CommandItem
              value="Presensi Kehadiran QR Code"
              onSelect={() => runCommand(() => router.push("/dashboard/attendance"))}
              className="flex items-center gap-2.5 py-2 px-2.5 rounded-md text-xs cursor-pointer hover:bg-slate-100 transition-colors"
            >
              <QrCode className="w-4 h-4 text-orange-600" />
              <span>Presensi & Check-in QR Pass</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator className="my-1 bg-slate-100" />

          {/* Group 3: Akun & Sesi */}
          <CommandGroup heading="Akun & Sesi">
            <CommandItem
              value="Profil Pengguna Saya"
              onSelect={() => runCommand(() => router.push("/dashboard"))}
              className="flex items-center gap-2.5 py-2 px-2.5 rounded-md text-xs cursor-pointer hover:bg-slate-100 transition-colors"
            >
              <User className="w-4 h-4 text-slate-500" />
              <span>Profil Pengguna & Status Role</span>
            </CommandItem>

            <CommandItem
              value="Keluar Logout Sistem"
              onSelect={() => runCommand(() => logoutAction())}
              className="flex items-center gap-2.5 py-2 px-2.5 rounded-md text-xs text-rose-600 hover:bg-rose-50 cursor-pointer transition-colors"
            >
              <LogOut className="w-4 h-4 text-rose-600" />
              <span className="font-semibold">Keluar dari Sistem</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
