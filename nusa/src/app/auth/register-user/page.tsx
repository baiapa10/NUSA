"use client";

import { useState } from "react";
import Link from "next/link";

type ApiError = {
  errors?: string[];
};

type Role = "admin" | "cashier" | "staff";

export default function RegisterUserPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("admin");
  const [businessId, setBusinessId] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors([]);
    setLoading(true);

    try {
      const response = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          name,
          email,
          password,
          role,
          businessId: businessId || undefined,
        }),
      });

      if (!response.ok) {
        const data = (await response.json()) as ApiError;
        setErrors(data.errors ?? ["Gagal menambah user."]);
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
    <div className="relative min-h-screen overflow-hidden bg-[#f6f7f4]">
      <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-emerald-200/60 blur-3xl" />
      <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-teal-200/60 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-3xl items-center justify-center px-6 py-14">
        <div className="w-full rounded-3xl bg-white/95 p-8 shadow-[0_20px_60px_-30px_rgba(16,24,40,0.35)] backdrop-blur">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-emerald-600">NUSA</p>
            <h1 className="mt-3 text-2xl font-semibold text-slate-900">Tambah User</h1>
            <p className="mt-2 text-sm text-slate-500">Buat akun admin, kasir, atau staff untuk bisnis Anda.</p>
          </div>

          <form onSubmit={onSubmit} className="mt-8 grid gap-4">
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Nama Lengkap
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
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
              />
            </label>

            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Role
              <select
                value={role}
                onChange={(event) => setRole(event.target.value as Role)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
              >
                <option value="admin">Admin</option>
                <option value="cashier">Kasir</option>
                <option value="staff">Staff</option>
              </select>
            </label>

            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Business ID (opsional)
              <input
                value={businessId}
                onChange={(event) => setBusinessId(event.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
                placeholder="ObjectId bisnis"
              />
            </label>

            {errors.length > 0 && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                <ul className="list-disc space-y-1 pl-4">
                  {errors.map((err) => (
                    <li key={err}>{err}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Memproses..." : "Tambah User"}
              </button>
              <Link
                href="/"
                className="flex-1 rounded-xl border border-emerald-200 px-4 py-3 text-center text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
              >
                Kembali
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
