import Link from "next/link";
import { FileQuestion, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center p-6 text-center">
      <div className="p-4 rounded-full bg-zinc-800 text-zinc-300 mb-4 border border-zinc-700">
        <FileQuestion className="w-8 h-8" />
      </div>
      <h2 className="text-3xl font-extrabold tracking-tight text-white mb-2">
        404 - Halaman Tidak Ditemukan
      </h2>
      <p className="text-sm text-zinc-400 max-w-md mb-6">
        Halaman atau rute yang Anda tuju tidak tersedia atau telah dipindahkan.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium transition-colors border border-zinc-700"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali ke Halaman Utama
      </Link>
    </div>
  );
}
