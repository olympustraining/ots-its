import type { Metadata } from "next";
import { LoginView } from "@/components/auth/LoginView";

export const metadata: Metadata = {
  title: "Masuk ke Sistem | ITS Integrated Fitness Program × Olympus Training",
  description: "Portal masuk resmi member, coach, dan administrator ITS Integrated Fitness Program",
};

export default function LoginPage() {
  return <LoginView />;
}
