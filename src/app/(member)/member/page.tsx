import { getSession } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Image from "next/image";
import {
  QrCode,
  HeartPulse,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  Clock,
  Phone,
  ShieldCheck,
  Dumbbell,
  Flame,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default async function MemberPage() {
  const session = await getSession();

  if (!session || session.role !== "MEMBER") {
    redirect("/login");
  }

  // Ambil profil member lengkap dari database
  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    include: { memberProfile: true },
  });

  if (!user || !user.memberProfile) {
    redirect("/login");
  }

  const profile = user.memberProfile;
  const displayName = profile.namaPanggilan || profile.namaLengkap || user.name || "Member";
  const memberCode = `OTS-${user.id.slice(0, 8).toUpperCase()}`;

  // Hitung BMI otomatis
  let bmiValue: string | null = null;
  let bmiCategory = "Normal / Ideal";
  if (profile.tinggiBadan && profile.beratBadan) {
    const heightInMeters = profile.tinggiBadan / 100;
    const bmi = profile.beratBadan / (heightInMeters * heightInMeters);
    bmiValue = bmi.toFixed(1);
    if (bmi < 18.5) bmiCategory = "Di Bawah Ideal";
    else if (bmi >= 25) bmiCategory = "Di Atas Ideal";
  }

  const hasMedicalAlert = profile.kondisiMedis && profile.kondisiMedis.length > 0;

  return (
    <div className="space-y-6">
      {/* ===================================================================== */}
      {/* 1. GREETING BANNER                                                    */}
      {/* ===================================================================== */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
              Member Portal Aktif
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#012A60] tracking-tight">
            Halo, {displayName}!
          </h1>
          <p className="text-xs text-slate-600 mt-0.5">
            Selamat datang di portal kebugaran resmi ITS Integrated Fitness Program.
          </p>
        </div>

        <Badge className="bg-[#012A60] text-white text-xs px-3 py-1 font-bold uppercase tracking-wider">
          MEMBER
        </Badge>
      </div>

      {/* ===================================================================== */}
      {/* 2. DIGITAL MEMBER PASS (VIRTUAL MEMBERSHIP CARD & QR PASS)            */}
      {/* ===================================================================== */}
      <div id="qr-pass" className="scroll-mt-20">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#012A60] via-[#003B73] to-[#0A1D37] text-white p-5 sm:p-6 shadow-xl border border-sky-900/40">
          {/* Subtle Ambient Watermark */}
          <div className="absolute -right-8 -bottom-8 opacity-10 pointer-events-none">
            <Image
              src="/images/logos/its-logo-sm.webp"
              alt="ITS Watermark"
              width={200}
              height={200}
              className="object-contain"
            />
          </div>

          <div className="relative z-10 space-y-5">
            {/* Card Header: Logos & Badge */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/10 backdrop-blur-md p-1 border border-white/20 flex items-center justify-center">
                  <Image
                    src="/images/logos/its-logo-sm.webp"
                    alt="Logo ITS"
                    width={24}
                    height={24}
                    className="object-contain"
                  />
                </div>
                <div className="w-8 h-8 rounded-lg bg-white/10 backdrop-blur-md p-1 border border-white/20 flex items-center justify-center">
                  <Image
                    src="/images/logos/olympus-logo-blue-sm.webp"
                    alt="Logo Olympus"
                    width={24}
                    height={24}
                    className="object-contain rounded-full"
                  />
                </div>
                <div className="text-left">
                  <p className="text-xs font-black tracking-tight leading-none text-white">
                    ITS &bull; OLYMPUS
                  </p>
                  <p className="text-[9px] text-sky-200/90 font-medium tracking-tight mt-0.5">
                    Integrated Fitness Program
                  </p>
                </div>
              </div>

              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                ACTIVE PASS
              </span>
            </div>

            {/* Card Middle: Member Name & QR Code */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-bold text-sky-300 tracking-wider">
                  Nama Anggota
                </p>
                <p className="text-lg sm:text-xl font-black text-white tracking-tight">
                  {profile.namaLengkap}
                </p>
                <p className="text-xs text-sky-200/80 font-mono">
                  ID: {memberCode}
                </p>
              </div>

              {/* QR Code Container */}
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md p-2.5 rounded-xl border border-white/20 shrink-0">
                <div className="w-16 h-16 bg-white rounded-lg p-1.5 flex items-center justify-center shadow-inner">
                  <QrCode className="w-full h-full text-[#012A60]" />
                </div>
                <div className="text-left text-[10px] text-sky-100 max-w-[120px]">
                  <p className="font-bold text-white leading-tight">Presensi Latihan</p>
                  <p className="opacity-80 leading-tight mt-0.5">Scan di resepsionis / coach</p>
                </div>
              </div>
            </div>

            {/* Card Bottom: Phone & Status */}
            <div className="pt-3 border-t border-white/15 flex items-center justify-between text-[11px] text-sky-200/80">
              <span>WhatsApp: {user.phone}</span>
              <span className="font-semibold text-white">
                {profile.gender === "MALE" ? "Atlet Pria" : "Atlet Wanita"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 3. BIOMETRIC DATA & PHYSICAL STATS                                    */}
      {/* ===================================================================== */}
      <div id="profile" className="space-y-3 scroll-mt-20">
        <h2 className="text-sm font-bold text-[#012A60] uppercase tracking-wider flex items-center gap-1.5">
          <Activity className="w-4 h-4 text-[#012A60]" />
          Data Fisik & Kebugaran Pribadi
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {/* Stat 1: Tinggi Badan */}
          <Card className="bg-white border-slate-200/80 shadow-xs">
            <CardContent className="p-3.5 space-y-1">
              <p className="text-[10px] font-bold uppercase text-slate-400">
                Tinggi Badan
              </p>
              <div className="text-xl font-black text-[#012A60] tabular-nums">
                {profile.tinggiBadan || "-"} <span className="text-xs font-normal text-slate-500">cm</span>
              </div>
              <p className="text-[10px] text-slate-500">Postur latihan</p>
            </CardContent>
          </Card>

          {/* Stat 2: Berat Badan */}
          <Card className="bg-white border-slate-200/80 shadow-xs">
            <CardContent className="p-3.5 space-y-1">
              <p className="text-[10px] font-bold uppercase text-slate-400">
                Berat Badan
              </p>
              <div className="text-xl font-black text-[#012A60] tabular-nums">
                {profile.beratBadan || "-"} <span className="text-xs font-normal text-slate-500">kg</span>
              </div>
              <p className="text-[10px] text-slate-500">Bobot tubuh aktif</p>
            </CardContent>
          </Card>

          {/* Stat 3: Indeks Massa Tubuh (BMI) */}
          <Card className="bg-white border-slate-200/80 shadow-xs">
            <CardContent className="p-3.5 space-y-1">
              <p className="text-[10px] font-bold uppercase text-slate-400">
                Indeks Massa (BMI)
              </p>
              <div className="text-xl font-black text-[#012A60] tabular-nums">
                {bmiValue || "-"}
              </div>
              <p className="text-[10px] text-emerald-600 font-semibold truncate">
                {bmiCategory}
              </p>
            </CardContent>
          </Card>

          {/* Stat 4: Golongan Darah */}
          <Card className="bg-white border-slate-200/80 shadow-xs">
            <CardContent className="p-3.5 space-y-1">
              <p className="text-[10px] font-bold uppercase text-slate-400">
                Golongan Darah
              </p>
              <div className="text-xl font-black text-[#012A60]">
                {profile.golonganDarah ? `Gol. ${profile.golonganDarah}` : "-"}
              </div>
              <p className="text-[10px] text-slate-500">Identifikasi medis</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 4. HEALTH ALERT & EMERGENCY CONTACT                                  */}
      {/* ===================================================================== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Card Medis */}
        <Card
          className={`shadow-xs ${
            hasMedicalAlert
              ? "bg-rose-50/70 border-rose-200"
              : "bg-emerald-50/70 border-emerald-200"
          }`}
        >
          <CardHeader className="pb-2">
            <CardTitle
              className={`text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${
                hasMedicalAlert ? "text-rose-800" : "text-emerald-800"
              }`}
            >
              {hasMedicalAlert ? (
                <>
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                  Perhatian Khusus Medis Latihan
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Status Kebugaran & Medis
                </>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-xs">
            {hasMedicalAlert ? (
              <>
                <div className="flex flex-wrap gap-1.5">
                  {profile.kondisiMedis.map((kondisi) => (
                    <Badge
                      key={kondisi}
                      variant="destructive"
                      className="text-xs font-bold px-2 py-0.5 bg-rose-600 text-white"
                    >
                      {kondisi}
                    </Badge>
                  ))}
                </div>
                <p className="text-rose-900 leading-relaxed font-medium">
                  {profile.catatanMedis ||
                    "Harap membawa perlengkapan/obat pribadi dan segera beri tahu coach jika merasa kelelahan."}
                </p>
              </>
            ) : (
              <p className="text-emerald-900 leading-relaxed font-medium">
                Kondisi fisik prima tanpa riwayat cedera aktif. Siap mengikuti seluruh sesi kekuatan dan kardio.
              </p>
            )}
          </CardContent>
        </Card>

        {/* Card Kontak Darurat */}
        <Card className="bg-white border-slate-200/80 shadow-xs">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-[#012A60] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#012A60]" />
              Kontak Darurat Terdaftar
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-xs text-slate-700">
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">Nama Kerabat:</span>
              <span className="font-bold text-slate-800">
                {profile.namaKontakDarurat || "-"}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">Hubungan:</span>
              <span className="font-semibold text-slate-800">
                {profile.hubunganKontakDarurat || "-"}
              </span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-500">Nomor Telepon:</span>
              <span className="font-mono font-bold text-[#012A60]">
                {profile.nomorKontakDarurat || "-"}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ===================================================================== */}
      {/* 5. JADWAL KELAS & PROGRAM TRI-PILLAR HARI INI                         */}
      {/* ===================================================================== */}
      <div id="programs" className="space-y-3 scroll-mt-20">
        <h2 className="text-sm font-bold text-[#012A60] uppercase tracking-wider flex items-center gap-1.5">
          <Dumbbell className="w-4 h-4 text-[#012A60]" />
          Jadwal Program Kebugaran Terintegrasi
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Program 1 */}
          <Card className="bg-white border-sky-200/80 shadow-xs hover:border-sky-400 transition-colors">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <Badge className="bg-[#0284C7] text-white text-[10px]">
                  FoundFit
                </Badge>
                <span className="text-[10px] text-slate-400 font-semibold flex items-center gap-1">
                  <Clock className="w-3 h-3" /> 16:00 WIB
                </span>
              </div>
              <CardTitle className="text-sm font-bold text-[#012A60] pt-1">
                FoundFit Strength
              </CardTitle>
              <CardDescription className="text-xs text-slate-500">
                Kekuatan Fungsional & Postur
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 text-[11px] text-slate-600">
              Lokasi: Gym Lt. 2 Kampus ITS Sukolilo
            </CardContent>
          </Card>

          {/* Program 2 */}
          <Card className="bg-white border-orange-200/80 shadow-xs hover:border-orange-400 transition-colors">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <Badge className="bg-[#EA580C] text-white text-[10px]">
                  Zumba
                </Badge>
                <span className="text-[10px] text-slate-400 font-semibold flex items-center gap-1">
                  <Clock className="w-3 h-3" /> 18:30 WIB
                </span>
              </div>
              <CardTitle className="text-sm font-bold text-[#012A60] pt-1">
                Zumba Cardio Burn
              </CardTitle>
              <CardDescription className="text-xs text-slate-500">
                Kardiovaskular & Ketahanan
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 text-[11px] text-slate-600">
              Lokasi: Studio Aerobik Utama
            </CardContent>
          </Card>

          {/* Program 3 */}
          <Card className="bg-white border-emerald-200/80 shadow-xs hover:border-emerald-400 transition-colors">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <Badge className="bg-[#10B981] text-white text-[10px]">
                  Yoga
                </Badge>
                <span className="text-[10px] text-slate-400 font-semibold flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Sabtu 07:00
                </span>
              </div>
              <CardTitle className="text-sm font-bold text-[#012A60] pt-1">
                Yoga & Mobility
              </CardTitle>
              <CardDescription className="text-xs text-slate-500">
                Fleksibilitas & Pemulihan
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0 text-[11px] text-slate-600">
              Lokasi: Gazebo Sport Science
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
