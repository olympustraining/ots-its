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
      <AppSidebar
        role={role}
        userName={namaLengkap}
        username={username}
        email={email}
      />
      <SidebarInset className="flex flex-1 flex-col min-w-0 bg-[#F8FAFC]">
        <DashboardNavbar
          role={role}
          userName={namaLengkap}
          username={username}
          phone={phone}
          email={email}
        />
        <div className="flex flex-1 flex-col gap-4 p-4 pt-4">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
