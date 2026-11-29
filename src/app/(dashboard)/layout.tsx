import { getSession } from "@/lib/auth/session";
import { redirect } from "next/navigation";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardNavbar } from "@/components/dashboard/DashboardNavbar";

export const metadata = {
  title: "Dashboard Operasional | OTS-ITS",
  description: "Pusat kendali dan manajemen kebugaran terintegrasi ITS × Olympus Training",
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  // Proteksi lapis kedua: pastikan sesi valid
  if (!session) {
    redirect("/login");
  }

  const { role, username, phone, email, namaLengkap } = session;

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex text-slate-900 antialiased selection:bg-[#012A60] selection:text-white">
      {/* 1. Desktop Sidebar (Sticky, w-64) */}
      <DashboardSidebar
        role={role}
        userName={namaLengkap}
        username={username}
      />

      {/* 2. Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Top Navbar */}
        <DashboardNavbar
          role={role}
          userName={namaLengkap}
          username={username}
          phone={phone}
          email={email}
        />

        {/* Dynamic Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
