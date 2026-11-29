"use client";

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { NavSoonItem } from "./sidebar-nav-data";

interface NavSoonProps {
  label?: string;
  items: NavSoonItem[];
}

export function NavSoon({ label = "Segera Hadir", items }: NavSoonProps) {
  return (
    <SidebarGroup className="mt-3">
      {label && (
        <SidebarGroupLabel className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-1">
          {label}
        </SidebarGroupLabel>
      )}

      <SidebarMenu className="space-y-0.5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                tooltip={`${item.title} (Segera Hadir)`}
                className="text-xs font-medium text-slate-400 hover:text-slate-500 hover:bg-slate-50/50 cursor-not-allowed select-none"
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-slate-300" />
                    <span className="truncate">{item.title}</span>
                  </div>

                  <span className="text-[9px] font-bold tracking-wider px-1.5 py-0.2 rounded-full uppercase bg-slate-100 text-slate-500 border border-slate-200/80">
                    {item.badge || "Soon"}
                  </span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
