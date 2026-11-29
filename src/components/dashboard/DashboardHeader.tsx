"use client";

import { Calendar, Download } from "lucide-react";

export type DashboardTab = "overview" | "reports" | "activities";

interface DashboardHeaderProps {
  title?: string;
  activeTab: DashboardTab;
  onTabChange: (tab: DashboardTab) => void;
  dateRangeText?: string;
}

export function DashboardHeader({
  title = "Project Dashboard",
  activeTab,
  onTabChange,
  dateRangeText = "14 Nov 2026 - 11 Dec 2026",
}: DashboardHeaderProps) {
  const tabs: { id: DashboardTab; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "reports", label: "Reports" },
    { id: "activities", label: "Activities" },
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Baris Atas: Judul Halaman & Tombol Aksi */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          {title}
        </h1>

        {/* Action Buttons: Rentang Tanggal & Ekspor */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 px-3 py-2 rounded-lg border border-slate-200/90 shadow-2xs transition-colors"
          >
            <Calendar className="size-3.5 text-slate-500" />
            <span>{dateRangeText}</span>
          </button>

          <button
            type="button"
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 px-3 py-2 rounded-lg border border-slate-200/90 shadow-2xs transition-colors"
          >
            <Download className="size-3.5 text-slate-500" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Tab Switcher Pills */}
      <div className="flex items-center gap-1 bg-slate-100/70 p-1 rounded-lg border border-slate-200/60 w-fit">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-colors ${
                isActive
                  ? "bg-[#012A60] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
