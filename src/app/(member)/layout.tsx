import { getSession } from "@/lib/auth/session";
import { redirect } from "next/navigation";
import { MemberNavbar } from "@/components/member/MemberNavbar";
import { MemberBottomNav } from "@/components/member/MemberBottomNav";

export const metadata = {
  title: "Portal Member | ITS Integrated Fitness Program",
  description: "Akses kartu anggota digital, rekam medis, data fisik, dan jadwal kelas kebugaran ITS × Olympus",
};

export default async function MemberLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  // 1. Wajib login
  if (!session) {
    redirect("/login");
  }

  // 2. Proteksi Peran: Hanya MEMBER yang boleh mengakses portal ini
  if (session.role !== "MEMBER") {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col text-slate-900 antialiased selection:bg-[#012A60] selection:text-white pb-16 md:pb-8">
      {/* Top Navbar Member */}
      <MemberNavbar
        name={session.namaLengkap}
        username={session.username}
      />

      {/* Main Content */}
      <main className="flex-1 w-full max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <MemberBottomNav />
    </div>
  );
}
