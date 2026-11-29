export default function DashboardPage() {
  return (
    <div className="flex flex-1 flex-col gap-4">
      {/* 3 Grid Placeholder Cards (Sesuai Layout Kanonik shadcn/ui) */}
      <div className="grid auto-rows-min gap-4 md:grid-cols-3">
        <div className="aspect-video rounded-xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-center text-xs text-slate-400 font-medium">
          Area Konten 1
        </div>
        <div className="aspect-video rounded-xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-center text-xs text-slate-400 font-medium">
          Area Konten 2
        </div>
        <div className="aspect-video rounded-xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-center text-xs text-slate-400 font-medium">
          Area Konten 3
        </div>
      </div>

      {/* Main Canvas Placeholder */}
      <div className="min-h-[500px] flex-1 rounded-xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-center text-xs text-slate-400 font-medium">
        Main Canvas Layout Area
      </div>
    </div>
  );
}
