"use client";

import { Card, CardContent } from "@/components/ui/card";

export interface YearlyProgressItem {
  year: number;
  projectsCount: number;
  percentage: number;
  isCurrent?: boolean;
}

const DEFAULT_YEARS: YearlyProgressItem[] = [
  { year: 2024, projectsCount: 57, percentage: 88, isCurrent: true },
  { year: 2023, projectsCount: 29, percentage: 55 },
  { year: 2022, projectsCount: 35, percentage: 65 },
];

export function YearlyAchievementCard({
  years = DEFAULT_YEARS,
}: {
  years?: YearlyProgressItem[];
}) {
  return (
    <Card className="bg-white border-slate-200/80 shadow-xs h-full">
      <CardContent className="p-5 flex flex-col h-full justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Achievement by Year
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            You completed more projects per day on average this year than last year.
          </p>
        </div>

        {/* Progress Bar Tahunan */}
        <div className="space-y-3">
          {years.map((item) => (
            <div key={item.year}>
              <div className="flex items-center justify-between text-xs mb-1">
                <span
                  className={
                    item.isCurrent
                      ? "font-bold text-slate-900"
                      : "font-semibold text-slate-700"
                  }
                >
                  {item.projectsCount} projects
                </span>
              </div>
              <div className="w-full bg-slate-100 rounded-md h-7 overflow-hidden flex items-center px-2 relative">
                <div
                  className={`absolute inset-y-0 left-0 rounded-md transition-all ${
                    item.isCurrent ? "bg-[#012A60]" : "bg-slate-300"
                  }`}
                  style={{ width: `${item.percentage}%` }}
                />
                <span
                  className={`relative z-10 text-xs font-bold ${
                    item.isCurrent ? "text-white" : "text-slate-700"
                  }`}
                >
                  {item.year}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
