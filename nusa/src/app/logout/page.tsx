"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function LogoutPage() {
  const [message, setMessage] = useState("Memproses logout...");

  useEffect(() => {
    let active = true;

    async function run() {
      try {
        const response = await fetch("/api/auth/logout", {
          method: "POST",
          credentials: "include",
        });
        if (!response.ok) throw new Error("Logout gagal");
        if (active) setMessage("Logout berhasil. Sampai jumpa!");
      } catch {
        if (active) setMessage("Logout gagal. Silakan coba lagi.");
      }
    }

    run();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f6f7f4] px-6">
      <div className="max-w-md rounded-3xl border border-emerald-100 bg-white px-8 py-6 text-center shadow-[0_25px_60px_-40px_rgba(16,24,40,0.45)]">
        <p className="text-xs uppercase tracking-[0.2em] text-emerald-600">NUSA</p>
        <h1 className="mt-3 text-2xl font-semibold text-slate-900">Logout</h1>
        <p className="mt-2 text-sm text-slate-500">{message}</p>
        <Link
          href="/login"
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-700"
        >
          Kembali ke Login
        </Link>
      </div>
    </div>
  );
}
