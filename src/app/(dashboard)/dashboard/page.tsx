"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  DashboardHeader,
  DashboardTab,
} from "@/components/dashboard/DashboardHeader";
import { MetricCards } from "@/components/dashboard/MetricCards";
import { ProjectsOverviewChart } from "@/components/dashboard/ProjectsOverviewChart";
import { ProfessionalsCard } from "@/components/dashboard/ProfessionalsCard";
import { ReminderCard } from "@/components/dashboard/ReminderCard";
import { YearlyAchievementCard } from "@/components/dashboard/YearlyAchievementCard";
import { ProjectEfficiencyChart } from "@/components/dashboard/ProjectEfficiencyChart";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");

  return (
    <div className="space-y-6 pb-8">
      {/* ===================================================================== */}
      {/* 1. HEADER: JUDUL, RENTANG TANGGAL, EKSPOR & TAB SWITCHER              */}
      {/* ===================================================================== */}
      <DashboardHeader
        title="Project Dashboard"
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* ===================================================================== */}
      {/* 2. ROW 1: 4 KARTU METRIK KPI (REUSABLE COMPONENT)                     */}
      {/* ===================================================================== */}
      <MetricCards />

      {/* ===================================================================== */}
      {/* 3. ROW 2: PROJECTS OVERVIEW MULTI-WAVE AREA CHART & PROFESSIONALS     */}
      {/* ===================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left (8 Cols): Recharts Area Multi-Wave Chart */}
        <Card className="lg:col-span-8 bg-white border-slate-200/80 shadow-xs">
          <CardContent className="p-5">
            <ProjectsOverviewChart />
          </CardContent>
        </Card>

        {/* Right (4 Cols): Today's Heroes & Highlights */}
        <div className="lg:col-span-4">
          <ProfessionalsCard />
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 4. ROW 3: REMINDER, YEARLY ACHIEVEMENT, & PROJECT EFFICIENCY GAUGE    */}
      {/* ===================================================================== */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
        {/* Kolom 1 (5 Cols): Reminder Widget (Low, Medium, High) */}
        <div className="lg:col-span-5">
          <ReminderCard />
        </div>

        {/* Kolom 2 (4 Cols): Achievement by Year Progress Bars */}
        <div className="lg:col-span-4">
          <YearlyAchievementCard />
        </div>

        {/* Kolom 3 (3 Cols): Recharts Donut Gauge Project Efficiency */}
        <Card className="lg:col-span-3 bg-white border-slate-200/80 shadow-xs">
          <CardContent className="p-5 h-full">
            <ProjectEfficiencyChart />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
