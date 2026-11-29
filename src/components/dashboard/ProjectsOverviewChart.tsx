"use client";

import { useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  { date: "Sep 18", value1: 45, value2: 25 },
  { date: "Sep 27", value1: 72, value2: 40 },
  { date: "Oct 5", value1: 38, value2: 60 },
  { date: "Oct 13", value1: 85, value2: 48 },
  { date: "Oct 21", value1: 52, value2: 30 },
  { date: "Oct 30", value1: 95, value2: 65 },
  { date: "Nov 7", value1: 64, value2: 42 },
  { date: "Nov 15", value1: 88, value2: 70 },
  { date: "Nov 24", value1: 58, value2: 35 },
  { date: "Dec 2", value1: 92, value2: 55 },
  { date: "Dec 11", value1: 78, value2: 45 },
];

export function ProjectsOverviewChart() {
  const [range, setRange] = useState<"3m" | "30d" | "7d">("3m");

  return (
    <div className="w-full">
      {/* Header Widget */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Projects Overview
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Total tren aktivitas dan performa per 3 bulan terakhir
          </p>
        </div>

        {/* Range Pill Selector */}
        <div className="flex items-center gap-1 bg-slate-100/80 p-1 rounded-lg border border-slate-200/60 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setRange("3m")}
            className={`text-[11px] font-semibold px-2.5 py-1 rounded-md transition-colors ${
              range === "3m"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            Last 3 months
          </button>
          <button
            type="button"
            onClick={() => setRange("30d")}
            className={`text-[11px] font-semibold px-2.5 py-1 rounded-md transition-colors ${
              range === "30d"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            Last 30 days
          </button>
          <button
            type="button"
            onClick={() => setRange("7d")}
            className={`text-[11px] font-semibold px-2.5 py-1 rounded-md transition-colors ${
              range === "7d"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            Last 7 days
          </button>
        </div>
      </div>

      {/* Multi-Wave Area Chart */}
      <div className="h-64 sm:h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorWave1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#012A60" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#012A60" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="colorWave2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FF5A1F" stopOpacity={0.22} />
                <stop offset="95%" stopColor="#FF5A1F" stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "#94A3B8" }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "#94A3B8" }}
            />
            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="rounded-lg border border-slate-200 bg-white p-2 shadow-md">
                      <p className="text-[11px] font-bold text-slate-900 mb-1">
                        {label}
                      </p>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="w-2 h-2 rounded-full bg-[#012A60]" />
                        <span className="text-slate-600">Aktivitas Utama:</span>
                        <span className="font-bold text-slate-900">
                          {payload[0]?.value} Sesi
                        </span>
                      </div>
                      {payload[1] && (
                        <div className="flex items-center gap-2 text-xs mt-0.5">
                          <span className="w-2 h-2 rounded-full bg-[#FF5A1F]" />
                          <span className="text-slate-600">Presensi Sesi:</span>
                          <span className="font-bold text-slate-900">
                            {payload[1]?.value} Atlet
                          </span>
                        </div>
                      )}
                    </div>
                  );
                }
                return null;
              }}
            />

            <Area
              type="monotone"
              dataKey="value1"
              stroke="#012A60"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorWave1)"
            />
            <Area
              type="monotone"
              dataKey="value2"
              stroke="#FF5A1F"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorWave2)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
