import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ITS Integrated Fitness Program",
    short_name: "OTS-ITS",
    description: "Program kebugaran terintegrasi berbasis sains olahraga kolaborasi ITS & Olympus Training",
    start_url: "/login",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#012A60",
    icons: [
      {
        src: "/images/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/images/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
