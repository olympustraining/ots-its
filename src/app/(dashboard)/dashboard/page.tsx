"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Calendar,
  Download,
  DollarSign,
  FolderKanban,
  Users,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Clock3,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ProjectsOverviewChart } from "@/components/dashboard/ProjectsOverviewChart";
import { ProjectEfficiencyChart } from "@/components/dashboard/ProjectEfficiencyChart";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "reports" | "activities">("overview");

  return (
    <div className="space-y-6 pb-8">
      {/* ===================================================================== */}
      {/* 1. PAGE HEADER: TITLE, DATE PICKER, EXPORT & TABS (PERSIS SCREENSHOT) */}
      {/* ===================================================================== */}
      <div className="flex flex-col gap-4">
        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Project Dashboard
          </h1>

          {/* Action Buttons: Date Range & Export */}
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 px-3 py-2 rounded-lg border border-slate-200/90 shadow-2xs transition-colors"
            >
              <Calendar className="w-3.5 h-3.5 text-slate-500" />
              <span>14 Nov 2026 - 11 Dec 2026</span>
            </button>

            <button
              type="button"
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 px-3 py-2 rounded-lg border border-slate-200/90 shadow-2xs transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-slate-500" />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Tab Switcher Pills */}
        <div className="flex items-center gap-1 bg-slate-100/70 p-1 rounded-lg border border-slate-200/60 w-fit">
          <button
            type="button"
            onClick={() => setActiveTab("overview")}
            className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-colors ${
              activeTab === "overview"
                ? "bg-[#012A60] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Overview
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("reports")}
            className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-colors ${
              activeTab === "reports"
                ? "bg-[#012A60] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Reports
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("activities")}
            className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-colors ${
              activeTab === "activities"
                ? "bg-[#012A60] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Activities
          </button>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 2. ROW 1: 4 METRIC KPI CARDS                                          */}
      {/* ===================================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI Card 1: Total Revenue / Member */}
        <Card className="bg-white border-slate-200/80 shadow-xs hover:shadow-sm transition-shadow">
          <CardContent className="p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-600">
                Total Revenue
              </span>
              <DollarSign className="w-4 h-4 text-slate-400" />
            </div>

            <div className="flex items-center gap-1.5 mt-1 text-[11px] font-semibold text-emerald-600">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>+20.1% from last month</span>
            </div>

            <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-3 tabular-nums">
              $45,231.89
            </div>
          </CardContent>
        </Card>

        {/* KPI Card 2: Active Projects */}
        <Card className="bg-white border-slate-200/80 shadow-xs hover:shadow-sm transition-shadow">
          <CardContent className="p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-600">
                Active Projects
              </span>
              <FolderKanban className="w-4 h-4 text-slate-400" />
            </div>

            <div className="flex items-center gap-1.5 mt-1 text-[11px] font-semibold text-emerald-600">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>+5.02% from last month</span>
            </div>

            <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-3 tabular-nums">
              1.423
            </div>
          </CardContent>
        </Card>

        {/* KPI Card 3: New Leads / Presensi */}
        <Card className="bg-white border-slate-200/80 shadow-xs hover:shadow-sm transition-shadow">
          <CardContent className="p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-600">
                New Leads
              </span>
              <Users className="w-4 h-4 text-slate-400" />
            </div>

            <div className="flex items-center gap-1.5 mt-1 text-[11px] font-semibold text-rose-600">
              <ArrowDownRight className="w-3.5 h-3.5" />
              <span>-3.58% from last month</span>
            </div>

            <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-3 tabular-nums">
              3.500
            </div>
          </CardContent>
        </Card>

        {/* KPI Card 4: Time Spent */}
        <Card className="bg-white border-slate-200/80 shadow-xs hover:shadow-sm transition-shadow">
          <CardContent className="p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-600">
                Time Spent
              </span>
              <Clock className="w-4 h-4 text-slate-400" />
            </div>

            <div className="flex items-center gap-1.5 mt-1 text-[11px] font-semibold text-rose-600">
              <ArrowDownRight className="w-3.5 h-3.5" />
              <span>-3.58% from last month</span>
            </div>

            <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-3 tabular-nums">
              168h 40m
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ===================================================================== */}
      {/* 3. ROW 2: PROJECTS OVERVIEW (CHART) & PROFESSIONALS (AVATAR STACK)   */}
      {/* ===================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left (8 Cols): Projects Overview Multi-Wave Area Chart */}
        <Card className="lg:col-span-8 bg-white border-slate-200/80 shadow-xs">
          <CardContent className="p-5">
            <ProjectsOverviewChart />
          </CardContent>
        </Card>

        {/* Right (4 Cols): Professionals Card */}
        <Card className="lg:col-span-4 bg-white border-slate-200/80 shadow-xs flex flex-col justify-between">
          <CardContent className="p-5 flex flex-col h-full justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Professionals
              </span>
              <div className="text-3xl font-black text-slate-900 tracking-tight tabular-nums mt-1">
                357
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
                  <TrendingUp className="w-3 h-3" /> 7.8 / 10
                </span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">Avg. Quotes</span>
                <span className="font-bold text-rose-600 flex items-center gap-0.5">
                  <TrendingDown className="w-3 h-3" /> 730
                </span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">Avg. Agent Earnings</span>
                <span className="font-bold text-emerald-600 flex items-center gap-0.5">
                  <TrendingUp className="w-3 h-3" /> $2,309
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ===================================================================== */}
      {/* 4. ROW 3: REMINDER, ACHIEVEMENT BY YEAR, & PROJECT EFFICIENCY         */}
      {/* ===================================================================== */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
        {/* Column 1 (5 Cols): Reminder Widget */}
        <Card className="lg:col-span-5 bg-white border-slate-200/80 shadow-xs">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900">
                Reminder
              </h2>
              <button
                type="button"
                className="flex items-center gap-1 text-[11px] font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200 transition-colors"
              >
                <Plus className="w-3 h-3" />
                <span>Set Reminder</span>
              </button>
            </div>

            {/* 3 Reminder Sub-Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {/* Card 1: Low */}
              <div className="p-3 rounded-lg border border-slate-200/80 bg-slate-50/50 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-blue-500" />
                    <span className="text-[10px] font-bold text-slate-700">Low</span>
                  </div>
                  <Clock3 className="size-3.5 text-slate-400" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-medium">Today, 12:30</span>
                  <p className="text-xs font-semibold text-slate-800 line-clamp-2 mt-0.5">
                    Create a design training for beginners.
                  </p>
                </div>
                <span className="inline-block px-2 py-0.5 rounded bg-slate-200/70 text-slate-700 text-[9px] font-semibold w-fit">
                  Design Education
                </span>
              </div>

              {/* Card 2: Medium */}
              <div className="p-3 rounded-lg border border-slate-200/80 bg-slate-50/50 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-emerald-500" />
                    <span className="text-[10px] font-bold text-slate-700">Medium</span>
                  </div>
                  <CheckCircle2 className="size-3.5 text-slate-400" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-medium">Today, 10:00</span>
                  <p className="text-xs font-semibold text-slate-800 line-clamp-2 mt-0.5">
                    Have a meeting with the new design team.
                  </p>
                </div>
                <span className="inline-block px-2 py-0.5 rounded bg-slate-200/70 text-slate-700 text-[9px] font-semibold w-fit">
                  Meeting
                </span>
              </div>

              {/* Card 3: High */}
              <div className="p-3 rounded-lg border border-slate-200/80 bg-slate-50/50 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-rose-500" />
                    <span className="text-[10px] font-bold text-slate-700">High</span>
                  </div>
                  <AlertCircle className="size-3.5 text-slate-400" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-medium">Tomorrow, 16:30</span>
                  <p className="text-xs font-semibold text-slate-800 line-clamp-2 mt-0.5">
                    Respond to customer support emails.
                  </p>
                </div>
                <span className="inline-block px-2 py-0.5 rounded bg-slate-200/70 text-slate-700 text-[9px] font-semibold w-fit">
                  Customer Support
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Column 2 (4 Cols): Achievement by Year */}
        <Card className="lg:col-span-4 bg-white border-slate-200/80 shadow-xs">
          <CardContent className="p-5 flex flex-col h-full justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Achievement by Year
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                You completed more projects per day on average this year than last year.
              </p>
            </div>

            {/* Year Progress Bars */}
            <div className="space-y-3">
              {/* Year 2024 / Current */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-bold text-slate-900">57 projects</span>
                </div>
                <div className="w-full bg-slate-100 rounded-md h-7 overflow-hidden flex items-center px-2 relative">
                  <div
                    className="absolute inset-y-0 left-0 bg-[#012A60] rounded-md transition-all"
                    style={{ width: "88%" }}
                  />
                  <span className="relative z-10 text-xs font-bold text-white">
                    2024
                  </span>
                </div>
              </div>

              {/* Year 2023 */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-700">29 projects</span>
                </div>
                <div className="w-full bg-slate-100 rounded-md h-7 overflow-hidden flex items-center px-2 relative">
                  <div
                    className="absolute inset-y-0 left-0 bg-slate-300 rounded-md transition-all"
                    style={{ width: "55%" }}
                  />
                  <span className="relative z-10 text-xs font-bold text-slate-700">
                    2023
                  </span>
                </div>
              </div>

              {/* Year 2022 */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-700">35 projects</span>
                </div>
                <div className="w-full bg-slate-100 rounded-md h-7 overflow-hidden flex items-center px-2 relative">
                  <div
                    className="absolute inset-y-0 left-0 bg-slate-300 rounded-md transition-all"
                    style={{ width: "65%" }}
                  />
                  <span className="relative z-10 text-xs font-bold text-slate-700">
                    2022
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Column 3 (3 Cols): Project Efficiency Donut Gauge */}
        <Card className="lg:col-span-3 bg-white border-slate-200/80 shadow-xs">
          <CardContent className="p-5 h-full">
            <ProjectEfficiencyChart />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
