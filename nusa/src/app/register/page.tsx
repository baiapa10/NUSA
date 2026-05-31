"use client";

import { useState } from "react";
import Link from "next/link";

type ApiError = {
  errors?: string[];
};

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [businessPhone, setBusinessPhone] = useState("");
  const [businessAddress, setBusinessAddress] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const showBusinessFields = true;

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors([]);
    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          name,
          email,
          password,
          businessName: showBusinessFields ? businessName : undefined,
          businessPhone: showBusinessFields ? businessPhone : undefined,
          businessAddress: showBusinessFields ? businessAddress : undefined,
        }),
      });

      if (!response.ok) {
        const data = (await response.json()) as ApiError;
        setErrors(data.errors ?? ["Registrasi gagal. Coba lagi."]);
        return;
      }

      window.location.href = "/login";
    } catch {
      setErrors(["Jaringan bermasalah. Coba lagi."]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f5f7f6]">
      <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-emerald-200/60 blur-3xl" />
      <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-teal-200/60 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-6 py-14">
        <div className="grid w-full gap-8 rounded-3xl bg-white/90 p-6 shadow-[0_20px_60px_-30px_rgba(16,24,40,0.35)] backdrop-blur sm:p-10 lg:grid-cols-[0.95fr_1.05fr]">
          <form onSubmit={onSubmit} className="flex flex-col justify-center gap-6 px-2">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Daftarkan Usaha</h2>
              <p className="mt-1 text-sm text-slate-500">
                Buat akun dan hubungkan usaha Anda ke NUSA.
              </p>
            </div>

            <div className="grid gap-4">
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Nama Lengkap
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
                  placeholder="Nama pemilik"
                />
              </label>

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
                  autoComplete="new-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
                  placeholder="Minimal 6 karakter"
                />
              </label>

            </div>

            {showBusinessFields && (
              <div className="grid gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4">
                <p className="text-sm font-semibold text-emerald-800">Data Usaha</p>
                <label className="grid gap-2 text-sm font-medium text-slate-700">
                  Nama Usaha
                  <input
                    value={businessName}
                    onChange={(event) => setBusinessName(event.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
                    placeholder="NUSA Coffee"
                  />
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm font-medium text-slate-700">
                    Telepon
                    <input
                      value={businessPhone}
                      onChange={(event) => setBusinessPhone(event.target.value)}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
                      placeholder="08123456789"
                    />
                  </label>

                  <label className="grid gap-2 text-sm font-medium text-slate-700">
                    Alamat
                    <input
                      value={businessAddress}
                      onChange={(event) => setBusinessAddress(event.target.value)}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
                      placeholder="Jl. Sudirman No. 9"
                    />
                  </label>
                </div>
              </div>
            )}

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
              {loading ? "Memproses..." : "Buat Akun"}
            </button>

            <p className="text-center text-sm text-slate-500">
              Sudah punya akun?{" "}
              <Link href="/login" className="font-semibold text-emerald-700">
                Masuk
              </Link>
            </p>
          </form>

          <div className="flex h-full flex-col justify-between gap-8 rounded-2xl bg-slate-900 p-8 text-white">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-xs uppercase tracking-widest text-emerald-200">
                Produk Insight
              </div>
              <h3 className="mt-4 text-2xl font-semibold">Pantau kasir, stok, dan pemasukan tanpa ribet.</h3>
              <p className="mt-3 text-sm text-slate-300">
                Semua laporan harian tersaji otomatis. Atur multi-cabang, pantau trend, dan kelola tim dalam satu sistem.
              </p>
            </div>

            <div className="grid gap-4">
              {[
                "Dashboard real-time & laporan otomatis",
                "Integrasi POS & scanning barcode",
                "Manajemen kategori dan supplier",
                "Notifikasi stok menipis",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl bg-white/5 px-4 py-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-emerald-300" />
                  <span className="text-sm text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
