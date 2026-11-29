"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { NavMainItem } from "./sidebar-nav-data";

interface NavMainProps {
  label?: string;
  items: NavMainItem[];
}

export function NavMain({ label = "Menu Utama", items }: NavMainProps) {
  const pathname = usePathname();

  return (
    <SidebarGroup>
      {label && (
        <SidebarGroupLabel className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-1">
          {label}
        </SidebarGroupLabel>
      )}

      <SidebarMenu className="space-y-0.5">
        {items.map((item) => {
          const Icon = item.icon;

          // 1. Kasus Menu Tunggal (Tanpa Sub-menu, misal: Dashboard)
          if (!item.items || item.items.length === 0) {
            const isActive = pathname === item.url;
            return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive}
                  tooltip={item.title}
                  className="text-xs font-medium"
                >
                  <Link href={item.url || "#"}>
                    <Icon className="w-4 h-4 text-slate-500" />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          }

          // 2. Kasus Menu Beranting / Collapsible (misal: Manajemen)
          const isParentActive =
            item.isActive ||
            item.items.some((sub) => pathname === sub.url || pathname.startsWith(sub.url));

          return (
            <Collapsible
              key={item.title}
              asChild
              defaultOpen={isParentActive}
              className="group/collapsible"
            >
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton tooltip={item.title} className="text-xs font-medium">
                    <Icon className="w-4 h-4 text-slate-500" />
                    <span>{item.title}</span>
                    <ChevronRight className="ml-auto size-3.5 text-slate-400 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                  </SidebarMenuButton>
                </CollapsibleTrigger>

                <CollapsibleContent>
                  <SidebarMenuSub className="border-l border-slate-200/80 ml-3.5 px-2.5">
                    {item.items.map((subItem) => {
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
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
