import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Web System Platform",
  description: "Modern, scalable web system platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark">
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
