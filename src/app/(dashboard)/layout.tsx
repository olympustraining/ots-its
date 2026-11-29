import { getSession } from "@/lib/auth/session";
import { redirect } from "next/navigation";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/dashboard/AppSidebar";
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

  // Proteksi peran: Member diarahkan ke Portal Member
  if (role === "MEMBER") {
    redirect("/member");
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen w-full bg-[#F8FAFC] flex text-slate-900 antialiased selection:bg-[#012A60] selection:text-white">
        {/* Official shadcn Sidebar (Collapsible to icon mode & responsive drawer) */}
        <AppSidebar
          role={role}
          userName={namaLengkap}
          username={username}
          email={email}
        />

        {/* Inset Main Canvas */}
        <SidebarInset className="flex-1 flex flex-col min-w-0 bg-[#F8FAFC]">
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
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
