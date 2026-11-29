"use client";

import Image from "next/image";
import Link from "next/link";
import { SidebarHeader } from "@/components/ui/sidebar";

interface SidebarBrandProps {
  href?: string;
}

export function SidebarBrand({ href = "/dashboard" }: SidebarBrandProps) {
  return (
    <SidebarHeader className="h-14 p-0 px-3.5 border-b border-slate-200/80 flex flex-row items-center justify-between shrink-0">
      <Link
        href={href}
        className="flex items-center w-full transition-opacity hover:opacity-95"
      >
        {/* Tampilan saat Sidebar Collapsed (Ikon/Emblem Atletik Dinamis) */}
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

        {/* Tampilan saat Sidebar Expanded (Logo Resmi ITS Integrated Fitness Program) */}
        <div className="flex items-center group-data-[collapsible=icon]:hidden">
          <Image
            src="/images/logos/its-fitness-program-logo.webp"
            alt="ITS Integrated Fitness Program"
            width={180}
            height={50}
            className="h-8 w-auto object-contain drop-shadow-xs"
            priority
          />
        </div>
      </Link>
    </SidebarHeader>
  );
}
