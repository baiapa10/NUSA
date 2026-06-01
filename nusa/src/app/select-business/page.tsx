"use client";

import { useEffect, useMemo, useState } from "react";

type Business = {
  _id: string;
  name: string;
  address: string;
  phone: string;
  logo?: string;
};

type ApiError = { errors?: string[] };
type ApiResponse<T> = { data?: T };

type BusinessFormState = {
  name: string;
  phone: string;
  address: string;
  logo: string;
};

const emptyForm: BusinessFormState = { name: "", phone: "", address: "", logo: "" };

export default function SelectBusinessPage() {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<BusinessFormState>(emptyForm);

  const editingBusiness = useMemo(
    () => businesses.find((business) => business._id === editingId) ?? null,
    [businesses, editingId]
  );

  async function loadBusinesses() {
    setLoading(true);
    try {
      const response = await fetch("/api/businesses", { credentials: "include" });
      if (!response.ok) {
        const data = (await response.json()) as ApiError;
        setErrors(data.errors ?? ["Gagal memuat usaha."]);
        return;
      }

      const data = (await response.json()) as ApiResponse<Business[]>;
      setBusinesses(data.data ?? []);
    } catch {
      setErrors(["Jaringan bermasalah. Coba lagi."]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBusinesses();
  }, []);

  useEffect(() => {
    if (!editingBusiness) {
      setForm(emptyForm);
      return;
    }

    setForm({
      name: editingBusiness.name,
      phone: editingBusiness.phone,
      address: editingBusiness.address,
      logo: editingBusiness.logo ?? "",
    });
  }, [editingBusiness]);

  async function submitBusiness(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors([]);
    setSaving(true);

    try {
      const response = await fetch(editingId ? `/api/businesses/${editingId}` : "/api/businesses", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const data = (await response.json()) as ApiError;
        setErrors(data.errors ?? [editingId ? "Gagal memperbarui usaha." : "Gagal menambah usaha."]);
        return;
      }

      setEditingId(null);
      setForm(emptyForm);
      await loadBusinesses();
    } catch {
      setErrors(["Jaringan bermasalah. Coba lagi."]);
    } finally {
      setSaving(false);
    }
  }

  async function deleteBusiness(businessId: string) {
    setErrors([]);
    setSaving(true);

    try {
      const response = await fetch(`/api/businesses/${businessId}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!response.ok) {
        const data = (await response.json()) as ApiError;
        setErrors(data.errors ?? ["Gagal menghapus usaha."]);
        return;
      }

      if (editingId === businessId) {
        setEditingId(null);
      }

      await loadBusinesses();
    } catch {
      setErrors(["Jaringan bermasalah. Coba lagi."]);
    } finally {
      setSaving(false);
    }
  }

  async function selectBusiness(businessId: string) {
    setErrors([]);
    try {
      const response = await fetch("/api/auth/select-business", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ businessId }),
      });

      if (!response.ok) {
        const data = (await response.json()) as ApiError;
        setErrors(data.errors ?? ["Gagal memilih usaha."]);
        return;
      }

      window.location.href = `/dashboard/${businessId}`;
    } catch {
      setErrors(["Jaringan bermasalah. Coba lagi."]);
    }
  }

  return (
    <div className="min-h-screen bg-[#f6f7f4] px-6 py-10">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[360px_1fr]">
        <form onSubmit={submitBusiness} className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-[0_25px_60px_-40px_rgba(16,24,40,0.45)]">
          <p className="text-xs uppercase tracking-[0.2em] text-emerald-600">NUSA</p>
          <h1 className="mt-3 text-2xl font-semibold text-slate-900">
            {editingId ? "Edit Usaha" : "Tambah Usaha"}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {editingId ? "Perbarui data usaha yang dipilih." : "Tambah usaha baru lalu pilih untuk masuk ke dashboard."}
          </p>

          {errors.length > 0 && (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <ul className="list-disc space-y-1 pl-4">
                {errors.map((err) => (
                  <li key={err}>{err}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-5 grid gap-4">
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Nama Usaha
              <input
                value={form.name}
                onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-400"
                placeholder="NUSA Coffee"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Telepon
              <input
                value={form.phone}
                onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
                className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-400"
                placeholder="08123456789"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Alamat
              <textarea
                value={form.address}
                onChange={(event) => setForm((current) => ({ ...current, address: event.target.value }))}
                className="min-h-24 rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-400"
                placeholder="Jl. Sudirman No. 9"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Logo URL
              <input
                value={form.logo}
                onChange={(event) => setForm((current) => ({ ...current, logo: event.target.value }))}
                className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-400"
                placeholder="https://..."
              />
            </label>
          </div>

          <div className="mt-5 flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white disabled:opacity-70"
            >
              {saving ? "Menyimpan..." : editingId ? "Simpan Perubahan" : "Tambah Usaha"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(emptyForm);
                }}
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700"
              >
                Batal
              </button>
            )}
          </div>
        </form>

        <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-[0_25px_60px_-40px_rgba(16,24,40,0.45)]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Pilih Usaha</h2>
              <p className="mt-1 text-sm text-slate-500">Pilih usaha yang ingin Anda kelola.</p>
            </div>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
              {businesses.length} usaha
            </span>
          </div>

          {loading && (
            <div className="mt-6 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              Memuat daftar usaha...
            </div>
          )}

          {!loading && businesses.length === 0 && errors.length === 0 && (
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
              Belum ada usaha terdaftar.
            </div>
          )}

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {businesses.map((business) => (
              <article key={business._id} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{business.name}</h3>
                    <p className="mt-2 text-sm text-slate-500">{business.address}</p>
                    <p className="mt-1 text-xs text-slate-400">{business.phone}</p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700">
                    Business
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => selectBusiness(business._id)}
                    className="rounded-xl bg-emerald-600 px-3 py-2 text-sm font-semibold text-white"
                  >
                    Masuk Dashboard
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingId(business._id)}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteBusiness(business._id)}
                    className="rounded-xl border border-red-200 px-3 py-2 text-sm font-semibold text-red-700"
                  >
                    Hapus
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
