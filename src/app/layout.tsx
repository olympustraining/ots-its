import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#012A60",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: {
    default: "ITS Integrated Fitness Program × Olympus Training",
    template: "%s | ITS Integrated Fitness Program",
  },
  description:
    "Portal resmi program kebugaran terintegrasi berbasis sains olahraga kolaborasi Institut Teknologi Sepuluh Nopember & Olympus Training.",
  applicationName: "OTS-ITS",
  authors: [{ name: "Institut Teknologi Sepuluh Nopember & Olympus Training" }],
  keywords: [
    "ITS",
    "Institut Teknologi Sepuluh Nopember",
    "Olympus Training",
    "ITS Integrated Fitness Program",
    "Exercise is Medicine",
    "Sport Science",
    "Fitness Surabaya",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
      { url: "/images/icons/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/images/icons/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/login",
    title: "ITS Integrated Fitness Program × Olympus Training",
    description:
      "Portal resmi program kebugaran terintegrasi berbasis sains olahraga kolaborasi Institut Teknologi Sepuluh Nopember & Olympus Training.",
    siteName: "OTS-ITS",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "ITS Integrated Fitness Program × Olympus Training",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ITS Integrated Fitness Program × Olympus Training",
    description:
      "Program kebugaran terintegrasi berbasis sains olahraga kolaborasi ITS & Olympus Training.",
    images: ["/images/og-image.png"],
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className={`${GeistSans.className} min-h-screen bg-background font-sans antialiased text-foreground`}>
        {children}
      </body>
    </html>
  );
}
