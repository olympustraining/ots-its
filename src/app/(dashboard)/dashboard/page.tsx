import { getSession } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import {
  Users,
  UserCheck,
  Activity,
  ShieldCheck,
  Calendar,
  AlertTriangle,
  Dumbbell,
  HeartPulse,
  Clock,
  ArrowUpRight,
  CheckCircle2,
  Phone,
  Mail,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await getSession();
  const role = session?.role || "MEMBER";
  const isSuperadmin = role === "SUPERADMIN";

  // Ambil data aktual dari database
  const [memberCount, coachCount, membersList] = await Promise.all([
    prisma.user.count({ where: { role: "MEMBER" } }),
    prisma.user.count({ where: { role: "COACH" } }),
    prisma.user.findMany({
      where: { role: "MEMBER" },
      include: { memberProfile: true },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  // Hitung atlet dengan alert medis
  const medicalAlertAthletes = membersList.filter(
    (m) => m.memberProfile?.kondisiMedis && m.memberProfile.kondisiMedis.length > 0
  );

  const formattedDate = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <div className="space-y-6">
      {/* ===================================================================== */}
      {/* 1. WELCOME BANNER                                                     */}
      {/* ===================================================================== */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-200/80 gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              Sesi Terautentikasi Aktif
            </span>
            <span className="text-xs text-slate-400">&bull;</span>
            <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              {formattedDate}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-[#012A60] tracking-tight">
            Selamat datang, {session?.namaLengkap || session?.username}!
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            {isSuperadmin
              ? "Pusat komando dan manajemen terintegrasi ITS Integrated Fitness Program & Olympus Training."
              : "Portal pelatih: Pantau kesiapan fisik atlet, presensi sesi, dan peringatan medis latihan."}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge
            className={`px-3 py-1 text-xs font-bold uppercase tracking-wider ${
              isSuperadmin
                ? "bg-[#012A60] text-white"
                : "bg-sky-100 text-sky-800 border-sky-300"
            }`}
          >
            {isSuperadmin ? "Super Administrator" : "Coach Instruktur"}
          </Badge>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 2. KPI METRIC CARDS                                                   */}
      {/* ===================================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {isSuperadmin ? (
          <>
            {/* Card 1: Total Member */}
            <Card className="bg-white border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Total Member Aktif
                </CardTitle>
                <div className="p-2 rounded-md bg-sky-50 text-[#012A60]">
                  <Users className="w-4 h-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-black text-[#012A60] tabular-nums">
                  {memberCount}
                </div>
                <p className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
                  <span className="text-emerald-600 font-semibold flex items-center">
                    <ArrowUpRight className="w-3 h-3" /> 100%
                  </span>
                  terverifikasi profil fisik
                </p>
              </CardContent>
            </Card>

            {/* Card 2: Coach Aktif */}
            <Card className="bg-white border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Instruktur / Coach
                </CardTitle>
                <div className="p-2 rounded-md bg-emerald-50 text-emerald-700">
                  <UserCheck className="w-4 h-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-black text-[#012A60] tabular-nums">
                  {coachCount}
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  Staf pelatih kebugaran bersertifikasi
                </p>
              </CardContent>
            </Card>

            {/* Card 3: Utilisasi Gym */}
            <Card className="bg-white border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Okupansi Fasilitas
                </CardTitle>
                <div className="p-2 rounded-md bg-amber-50 text-amber-700">
                  <Activity className="w-4 h-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-black text-[#012A60] tabular-nums">
                  78%
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  Kapasitas optimal ruang latihan
                </p>
              </CardContent>
            </Card>

            {/* Card 4: Keamanan Sistem */}
            <Card className="bg-white border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Status Sistem
                </CardTitle>
                <div className="p-2 rounded-md bg-emerald-50 text-emerald-700">
                  <ShieldCheck className="w-4 h-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-black text-emerald-700">
                  Optimal
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  Database Cloud Supabase terhubung
                </p>
              </CardContent>
            </Card>
          </>
        ) : (
          <>
            {/* Coach Card 1: Sesi Hari Ini */}
            <Card className="bg-white border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Sesi Latihan Hari Ini
                </CardTitle>
                <div className="p-2 rounded-md bg-sky-50 text-[#012A60]">
                  <Clock className="w-4 h-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-black text-[#012A60] tabular-nums">
                  3 Sesi
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  FoundFit, Zumba, & Yoga
                </p>
              </CardContent>
            </Card>

            {/* Coach Card 2: Atlet Binaan */}
            <Card className="bg-white border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Total Atlet Terdaftar
                </CardTitle>
                <div className="p-2 rounded-md bg-emerald-50 text-emerald-700">
                  <Users className="w-4 h-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-black text-[#012A60] tabular-nums">
                  {memberCount} Member
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  100% data fisik tercatat
                </p>
              </CardContent>
            </Card>

            {/* Coach Card 3: Alert Medis */}
            <Card className="bg-white border-rose-200 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-xs font-bold text-rose-700 uppercase tracking-wider">
                  Peringatan Medis
                </CardTitle>
                <div className="p-2 rounded-md bg-rose-50 text-rose-700">
                  <AlertTriangle className="w-4 h-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-black text-rose-700 tabular-nums">
                  {medicalAlertAthletes.length} Atlet
                </div>
                <p className="text-[11px] text-rose-600 mt-1 font-medium">
                  Perlu perhatian khusus saat latihan
                </p>
              </CardContent>
            </Card>

            {/* Coach Card 4: Pengujian Fisik */}
            <Card className="bg-white border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Sport Science Test
                </CardTitle>
                <div className="p-2 rounded-md bg-sky-50 text-sky-700">
                  <HeartPulse className="w-4 h-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-black text-[#012A60] tabular-nums">
                  Siap Uji
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  VO2max & Uji Kekuatan Relatif
                </p>
              </CardContent>
            </Card>
          </>
        )}
      </div>

      {/* ===================================================================== */}
      {/* 3. ATLET & PERINGATAN MEDIS SECTION                                   */}
      {/* ===================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Kolom 1 & 2: Daftar Member / Atlet */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="bg-white border-slate-200/80 shadow-sm">
            <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-sm font-bold text-[#012A60]">
                  Direktori Atlet Terdaftar
                </CardTitle>
                <CardDescription className="text-xs text-slate-500">
                  Data fisik dan rekam kesehatan member aktif
                </CardDescription>
              </div>
              <Badge variant="outline" className="text-xs border-slate-200 text-slate-600">
                {membersList.length} Ditampilkan
              </Badge>
            </CardHeader>

            <CardContent className="pt-4 divide-y divide-slate-100">
              {membersList.map((member) => {
                const profile = member.memberProfile;
                const hasMedicalCondition =
                  profile?.kondisiMedis && profile.kondisiMedis.length > 0;

                return (
                  <div
                    key={member.id}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 first:pt-0 last:pb-0"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-xs text-[#012A60] shrink-0 mt-0.5">
                        {profile?.namaLengkap
                          ?.split(" ")
                          .slice(0, 2)
                          .map((n) => n[0])
                          .join("") || "M"}
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <p className="text-xs font-bold text-slate-800">
                            {profile?.namaLengkap || member.name}
                          </p>
                          <Badge
                            variant="secondary"
                            className="text-[9px] px-1.5 py-0 h-4 bg-slate-100 text-slate-600"
                          >
                            {profile?.gender === "MALE" ? "Pria" : "Wanita"}
                          </Badge>
                        </div>

                        <div className="flex items-center gap-3 text-[11px] text-slate-500">
                          <span>
                            TB: <strong className="text-slate-700">{profile?.tinggiBadan || "-"} cm</strong>
                          </span>
                          <span>&bull;</span>
                          <span>
                            BB: <strong className="text-slate-700">{profile?.beratBadan || "-"} kg</strong>
                          </span>
                          <span>&bull;</span>
                          <span>
                            Gol: <strong className="text-slate-700">{profile?.golonganDarah || "-"}</strong>
                          </span>
                        </div>

                        {profile?.catatanMedis && (
                          <p className="text-[10px] text-slate-500 italic">
                            Catatan: {profile.catatanMedis}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Status Alert Medis */}
                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1 shrink-0">
                      {hasMedicalCondition ? (
                        <div className="flex flex-wrap gap-1">
                          {profile?.kondisiMedis.map((medis) => (
                            <span
                              key={medis}
                              className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200"
                            >
                              <AlertTriangle className="w-2.5 h-2.5" />
                              {medis}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                          Bebas Cedera
                        </span>
                      )}

                      <span className="text-[10px] text-slate-400 font-mono">
                        {member.phone}
                      </span>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Kolom 3: Info Sesi Serta Detail Keamanan */}
        <div className="space-y-4">
          <Card className="bg-white border-slate-200/80 shadow-sm">
            <CardHeader className="pb-3 border-b border-slate-100">
              <CardTitle className="text-sm font-bold text-[#012A60]">
                Profil Sesi Terenkripsi
              </CardTitle>
              <CardDescription className="text-xs text-slate-500">
                Token JWT Jose aktif (Lapis 1 & 2)
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-3 space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">User ID</span>
                <span className="font-mono text-[11px] text-slate-800 truncate max-w-[150px]">
                  {session?.userId}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Username</span>
                <span className="font-semibold text-slate-800">
                  @{session?.username}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Nomor WhatsApp</span>
                <span className="text-slate-800 font-medium">
                  {session?.phone || "-"}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Email</span>
                <span className="text-slate-800 font-medium truncate max-w-[160px]">
                  {session?.email || "-"}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Hak Akses</span>
                <Badge className="bg-[#012A60] text-white text-[10px] h-4">
                  {role}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Quick Action Box */}
          <Card className="bg-sky-50/70 border-sky-100 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-bold text-[#012A60] uppercase tracking-wider flex items-center gap-1.5">
                <Dumbbell className="w-3.5 h-3.5 text-[#012A60]" />
                Program Tri-Pillar OTS
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-[11px] text-slate-600">
              <p>
                Sistem OTS-ITS terintegrasi dengan 3 pilar sport science:
              </p>
              <div className="space-y-1">
                <div className="flex items-center justify-between p-1.5 bg-white rounded-md border border-sky-100">
                  <span className="font-semibold text-[#0284C7]">FoundFit Strength</span>
                  <span className="text-[10px] text-slate-400">Kekuatan Fungsional</span>
                </div>
                <div className="flex items-center justify-between p-1.5 bg-white rounded-md border border-orange-100">
                  <span className="font-semibold text-[#EA580C]">Zumba Cardio</span>
                  <span className="text-[10px] text-slate-400">Kardiovaskular Energik</span>
                </div>
                <div className="flex items-center justify-between p-1.5 bg-white rounded-md border border-emerald-100">
                  <span className="font-semibold text-[#10B981]">Yoga & Mobility</span>
                  <span className="text-[10px] text-slate-400">Fleksibilitas & Recovery</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
