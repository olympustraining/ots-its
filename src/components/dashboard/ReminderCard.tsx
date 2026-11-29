"use client";

import { Plus, Clock3, CheckCircle2, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export interface ReminderItem {
  id: string;
  priority: "Low" | "Medium" | "High";
  timeText: string;
  title: string;
  tag: string;
}

const DEFAULT_REMINDERS: ReminderItem[] = [
  {
    id: "rem-1",
    priority: "Low",
    timeText: "Today, 12:30",
    title: "Create a design training for beginners.",
    tag: "Design Education",
  },
  {
    id: "rem-2",
    priority: "Medium",
    timeText: "Today, 10:00",
    title: "Have a meeting with the new design team.",
    tag: "Meeting",
  },
  {
    id: "rem-3",
    priority: "High",
    timeText: "Tomorrow, 16:30",
    title: "Respond to customer support emails.",
    tag: "Customer Support",
  },
];

const PRIORITY_CONFIG = {
  Low: {
    dotColor: "bg-blue-500",
    icon: <Clock3 className="size-3.5 text-slate-400" />,
  },
  Medium: {
    dotColor: "bg-emerald-500",
    icon: <CheckCircle2 className="size-3.5 text-slate-400" />,
  },
  High: {
    dotColor: "bg-rose-500",
    icon: <AlertCircle className="size-3.5 text-slate-400" />,
  },
};

export function ReminderCard({
  reminders = DEFAULT_REMINDERS,
  onSetReminder,
}: {
  reminders?: ReminderItem[];
  onSetReminder?: () => void;
}) {
  return (
    <Card className="bg-white border-slate-200/80 shadow-xs h-full">
      <CardContent className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-slate-900">Reminder</h2>
          <button
            type="button"
            onClick={onSetReminder}
            className="flex items-center gap-1 text-[11px] font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200 transition-colors"
          >
            <Plus className="size-3" />
            <span>Set Reminder</span>
          </button>
        </div>

        {/* 3 Sub-Cards Pengingat */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {reminders.map((rem) => {
            const config = PRIORITY_CONFIG[rem.priority];
            return (
              <div
                key={rem.id}
                className="p-3 rounded-lg border border-slate-200/80 bg-slate-50/50 flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className={`size-2 rounded-full ${config.dotColor}`} />
                    <span className="text-[10px] font-bold text-slate-700">
                      {rem.priority}
                    </span>
                  </div>
                  {config.icon}
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 block font-medium">
                    {rem.timeText}
                  </span>
                  <p className="text-xs font-semibold text-slate-800 line-clamp-2 mt-0.5">
                    {rem.title}
                  </p>
                </div>

                <span className="inline-block px-2 py-0.5 rounded bg-slate-200/70 text-slate-700 text-[9px] font-semibold w-fit">
                  {rem.tag}
                </span>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
