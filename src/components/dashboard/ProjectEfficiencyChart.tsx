"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { ChevronDown } from "lucide-react";

const efficiencyData = [
  { name: "Optimal", value: 186, color: "#012A60" },
  { name: "Kapasitas Tersisa", value: 45, color: "#E2E8F0" },
];

export function ProjectEfficiencyChart() {
  return (
    <div className="flex flex-col h-full justify-between">
      {/* Header Widget */}
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium text-slate-400">
            January - June 2026
          </span>
          <button
            type="button"
            className="flex items-center gap-1 text-[11px] font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200/80 px-2.5 py-1 rounded-md transition-colors"
          >
            <span>January</span>
            <ChevronDown className="w-3 h-3 text-slate-500" />
          </button>
        </div>

        <h3 className="text-base font-bold text-slate-900 mt-2">
          Project Efficiency
        </h3>
      </div>

      {/* Donut Gauge Chart */}
      <div className="relative h-44 sm:h-48 my-2 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={efficiencyData}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={75}
              startAngle={90}
              endAngle={-270}
              paddingAngle={3}
              dataKey="value"
            >
              {efficiencyData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} cornerRadius={4} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Center Metric Label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl sm:text-3xl font-black text-slate-900 tabular-nums leading-none">
            186
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 mt-1">
            Visitors
          </span>
        </div>
      </div>

      {/* Footer Stats Indicator */}
      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-[#012A60]" />
          <span className="text-[11px]">86% Utilisasi Optimal</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-slate-300" />
          <span className="text-[11px]">14% Cadangan</span>
        </div>
      </div>
    </div>
  );
}
