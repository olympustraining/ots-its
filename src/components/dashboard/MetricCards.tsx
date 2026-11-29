"use client";

import { ReactNode } from "react";
import {
  DollarSign,
  FolderKanban,
  Users,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export interface MetricCardItem {
  id: string;
  title: string;
  icon: ReactNode;
  changeText: string;
  isPositive: boolean;
  value: string;
}

interface MetricCardsProps {
  metrics?: MetricCardItem[];
}

const DEFAULT_METRICS: MetricCardItem[] = [
  {
    id: "revenue",
    title: "Total Revenue",
    icon: <DollarSign className="size-4 text-slate-400" />,
    changeText: "+20.1% from last month",
    isPositive: true,
    value: "$45,231.89",
  },
  {
    id: "projects",
    title: "Active Projects",
    icon: <FolderKanban className="size-4 text-slate-400" />,
    changeText: "+5.02% from last month",
    isPositive: true,
    value: "1.423",
  },
  {
    id: "leads",
    title: "New Leads",
    icon: <Users className="size-4 text-slate-400" />,
    changeText: "-3.58% from last month",
    isPositive: false,
    value: "3.500",
  },
  {
    id: "time",
    title: "Time Spent",
    icon: <Clock className="size-4 text-slate-400" />,
    changeText: "-3.58% from last month",
    isPositive: false,
    value: "168h 40m",
  },
];

export function KpiCard({ item }: { item: MetricCardItem }) {
  return (
    <Card className="bg-white border-slate-200/80 shadow-xs hover:shadow-sm transition-shadow">
      <CardContent className="p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-slate-600">{item.title}</span>
          {item.icon}
        </div>

        <div
          className={`flex items-center gap-1.5 mt-1 text-[11px] font-semibold ${
            item.isPositive ? "text-emerald-600" : "text-rose-600"
          }`}
        >
          {item.isPositive ? (
            <ArrowUpRight className="size-3.5" />
          ) : (
            <ArrowDownRight className="size-3.5" />
          )}
          <span>{item.changeText}</span>
        </div>

        <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-3 tabular-nums">
          {item.value}
        </div>
      </CardContent>
    </Card>
  );
}

export function MetricCards({ metrics = DEFAULT_METRICS }: MetricCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((item) => (
        <KpiCard key={item.id} item={item} />
      ))}
    </div>
  );
}
