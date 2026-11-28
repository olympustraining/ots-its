"use client";

import { useEffect } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { logger } from "@/lib/logger";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    logger.error("Client Error Boundary tertangkap", {
      context: "APP_ERROR_BOUNDARY",
      error,
    });
  }, [error]);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center p-6 text-center">
      <div className="p-4 rounded-full bg-rose-500/10 text-rose-500 mb-4 border border-rose-500/20">
        <AlertCircle className="w-8 h-8" />
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-white mb-2">
        Terjadi Kesalahan Sistem
      </h2>
      <p className="text-sm text-zinc-400 max-w-md mb-6">
        Sistem mendeteksi adanya kendala saat memproses halaman ini. Silakan coba muat ulang atau hubungi administrator jika masalah berlanjut.
      </p>
      <button
        onClick={() => reset()}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium transition-colors border border-zinc-700"
      >
        <RefreshCw className="w-4 h-4" />
        Muat Ulang Halaman
      </button>
    </div>
  );
}
