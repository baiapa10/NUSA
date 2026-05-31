"use client";

import { useState } from "react";
import Link from "next/link";

type ApiError = {
  errors?: string[];
};

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors([]);
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const data = (await response.json()) as ApiError;
        setErrors(data.errors ?? ["Login gagal. Coba lagi."]);
        return;
      }

      window.location.href = "/";
    } catch {
      setErrors(["Jaringan bermasalah. Coba lagi."]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f5f7f6]">
      <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-emerald-200/60 blur-3xl" />
      <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-lime-200/60 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-6 py-14">
        <div className="grid w-full gap-8 rounded-3xl bg-white/90 p-6 shadow-[0_20px_60px_-30px_rgba(16,24,40,0.35)] backdrop-blur sm:p-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col justify-between gap-10 rounded-2xl bg-gradient-to-br from-emerald-700 via-emerald-600 to-emerald-500 p-8 text-white shadow-inner">
            <div>
              <div className="inline-flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 text-sm">
                <span className="rounded-full bg-white px-2 py-1 text-xs font-semibold text-emerald-700">NU</span>
                NUSA POS
              </div>
              <h1 className="mt-6 text-3xl font-semibold leading-tight sm:text-4xl">
                Kendalikan bisnis, pantau semua cabang dalam satu dashboard.
              </h1>
              <p className="mt-4 text-sm/relaxed text-emerald-50/90">
                Login untuk melihat laporan real-time, stok menipis, dan performa kasir harian.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { label: "Total Pemasukan", value: "Rp 25.650.000" },
                { label: "Laba Bersih", value: "Rp 13.220.000" },
                { label: "Saldo Kas", value: "Rp 8.750.000" },
                { label: "Transaksi", value: "218 / minggu" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3"
                >
                  <p className="text-xs uppercase tracking-wider text-emerald-100/80">
                    {item.label}
                  </p>
                  <p className="mt-2 text-lg font-semibold">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={onSubmit} className="flex flex-col justify-center gap-6 px-2">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Masuk ke NUSA</h2>
              <p className="mt-1 text-sm text-slate-500">
                Gunakan email dan password akun Anda.
              </p>
            </div>

            <div className="grid gap-4">
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Email
                <input
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
                  placeholder="nama@usaha.com"
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Password
                <input
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
                  placeholder="Masukkan password"
                />
              </label>
            </div>

            {errors.length > 0 && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                <ul className="list-disc space-y-1 pl-4">
                  {errors.map((err) => (
                    <li key={err}>{err}</li>
                  ))}
                </ul>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Memproses..." : "Masuk"}
            </button>

            <p className="text-center text-sm text-slate-500">
              Belum punya akun?{" "}
              <Link href="/register" className="font-semibold text-emerald-700">
                Daftar sekarang
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
