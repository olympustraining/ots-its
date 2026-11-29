"use client";

import Image from "next/image";
import Link from "next/link";
import { SidebarHeader } from "@/components/ui/sidebar";

interface SidebarBrandProps {
  href?: string;
}

export function SidebarBrand({ href = "/dashboard" }: SidebarBrandProps) {
  return (
    <SidebarHeader className="h-14 p-0 px-3 border-b border-slate-200/80 flex flex-row items-center justify-between shrink-0 select-none">
      <Link
        href={href}
        className="flex items-center justify-between w-full transition-opacity hover:opacity-95"
      >
        {/* ================================================================= */}
        {/* A. TAMPILAN SAAT SIDEBAR COLLAPSED (ICON ONLY)                    */}
        {/* ================================================================= */}
        <div className="hidden group-data-[collapsible=icon]:flex items-center justify-center w-full">
          <Image
            src="/images/logos/its-fitness-program-emblem.webp"
            alt="ITS Integrated Fitness Program"
            width={28}
            height={28}
            className="w-7 h-7 object-contain drop-shadow-xs"
            priority
          />
        </div>

        {/* ================================================================= */}
        {/* B. TAMPILAN SAAT SIDEBAR EXPANDED: PROGRAM LOGO + LOGO ITS & OTS  */}
        {/* ================================================================= */}
        <div className="flex items-center justify-between w-full group-data-[collapsible=icon]:hidden gap-2">
          {/* Logo Utama: ITS Integrated Fitness Program */}
          <div className="flex items-center shrink min-w-0">
            <Image
              src="/images/logos/its-fitness-program-logo.webp"
              alt="ITS Integrated Fitness Program"
              width={145}
              height={40}
              className="h-7 w-auto object-contain drop-shadow-xs"
              priority
            />
          </div>

          {/* Logo Co-Branding Mitra: Logo Resmi ITS & Logo Resmi OTS */}
          <div className="flex items-center gap-1.5 shrink-0 pl-2 border-l border-slate-200/80">
            <div
              className="relative shrink-0 flex items-center justify-center"
              title="Institut Teknologi Sepuluh Nopember"
            >
              <Image
                src="/images/logos/its-logo-sm.webp"
                alt="Logo Resmi ITS"
                width={20}
                height={20}
                className="w-5 h-5 object-contain"
                priority
              />
            </div>

            <div
              className="relative shrink-0 flex items-center justify-center"
              title="Olympus Training System (Sport Science)"
            >
              <Image
                src="/images/logos/olympus-logo-blue-sm.webp"
                alt="Logo Resmi Olympus Training"
                width={20}
                height={20}
                className="w-5 h-5 object-contain rounded-full shadow-2xs"
                priority
              />
            </div>
          </div>
        </div>
      </Link>
    </SidebarHeader>
  );
}
