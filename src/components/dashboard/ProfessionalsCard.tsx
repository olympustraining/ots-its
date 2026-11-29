"use client";

import { TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface ProfessionalsCardProps {
  totalCount?: number;
}

export function ProfessionalsCard({ totalCount = 357 }: ProfessionalsCardProps) {
  return (
    <Card className="bg-white border-slate-200/80 shadow-xs flex flex-col justify-between h-full">
      <CardContent className="p-5 flex flex-col h-full justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Professionals
          </span>
          <div className="text-3xl font-black text-slate-900 tracking-tight tabular-nums mt-1">
            {totalCount}
          </div>
        </div>

        {/* Today's Heroes: Overlapping Avatar Stack */}
        <div>
          <span className="text-xs font-semibold text-slate-700 block mb-2.5">
            Today&apos;s Heroes
          </span>
          <div className="flex items-center -space-x-2">
            <Avatar className="size-9 rounded-full ring-2 ring-white border border-slate-200 shadow-xs">
              <AvatarImage src="/images/avatars/user-avatar.png" alt="Coach 1" />
              <AvatarFallback className="bg-[#012A60] text-white text-xs font-bold">TB</AvatarFallback>
            </Avatar>
            <Avatar className="size-9 rounded-full ring-2 ring-white border border-slate-200 shadow-xs">
              <AvatarImage src="/images/avatars/shadcn-user.png" alt="Coach 2" />
              <AvatarFallback className="bg-[#FF5A1F] text-white text-xs font-bold">DP</AvatarFallback>
            </Avatar>
            <Avatar className="size-9 rounded-full ring-2 ring-white border border-slate-200 shadow-xs">
              <AvatarFallback className="bg-sky-600 text-white text-xs font-bold">SR</AvatarFallback>
            </Avatar>
            <Avatar className="size-9 rounded-full ring-2 ring-white border border-slate-200 shadow-xs">
              <AvatarFallback className="bg-emerald-600 text-white text-xs font-bold">BK</AvatarFallback>
            </Avatar>
            <Avatar className="size-9 rounded-full ring-2 ring-white border border-slate-200 shadow-xs">
              <AvatarFallback className="bg-violet-600 text-white text-xs font-bold">AN</AvatarFallback>
            </Avatar>
            <div className="size-9 rounded-full ring-2 ring-white bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center shadow-xs">
              +3
            </div>
          </div>
        </div>

        {/* Highlights Metric Breakdown */}
        <div className="pt-3 border-t border-slate-100 space-y-2.5">
          <span className="text-xs font-bold text-slate-800 block">
            Highlights
          </span>

          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">Avg. Client Rating</span>
            <span className="font-bold text-emerald-600 flex items-center gap-0.5">
              <TrendingUp className="size-3" /> 7.8 / 10
            </span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">Avg. Quotes</span>
            <span className="font-bold text-rose-600 flex items-center gap-0.5">
              <TrendingDown className="size-3" /> 730
            </span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">Avg. Agent Earnings</span>
            <span className="font-bold text-emerald-600 flex items-center gap-0.5">
              <TrendingUp className="size-3" /> $2,309
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
