"use client";

import { UserRole } from "@/lib/auth/session";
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
import {
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { logoutAction } from "@/server/actions/auth.actions";
import {
  ChevronsUpDown,
  LogOut,
  ShieldCheck,
  UserCheck,
  Sparkles,
} from "lucide-react";

export interface NavUserData {
  name?: string | null;
  username?: string | null;
  email?: string | null;
  avatar?: string | null;
}

interface NavUserProps {
  user: NavUserData;
  role: UserRole;
}

export function NavUser({ user, role }: NavUserProps) {
  const isSuperadmin = role === "SUPERADMIN";
  const displayName = user.name || user.username || "Pengguna";
  const userEmail = user.email || `${user.username ? `@${user.username}` : "admin@its.ac.id"}`;

  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

  return (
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
                      src={user.avatar || "/images/avatars/user-avatar.png"}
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
                      src={user.avatar || "/images/avatars/user-avatar.png"}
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
  );
}
