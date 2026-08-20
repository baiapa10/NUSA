"use client";

import { useEffect, useState } from "react";

type Branch = { _id: string; name: string; address: string; phone?: string };

type BranchForm = { name: string; address: string; phone: string };

const emptyForm: BranchForm = { name: "", address: "", phone: "" };

export default function SelectBranchPage() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<BranchForm>(emptyForm);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  async function loadBranches() {
    setLoading(true);
    try {
      const res = await fetch("/api/branches", { credentials: "include" });
      if (!res.ok) {
        const data = await res.json();
        setErrors(data.errors ?? ["Gagal memuat cabang"]);
        return;
      }
      const data = await res.json();
      setBranches(data.data ?? []);
    } catch (e) {
      setErrors(["Jaringan bermasalah"]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBranches();
  }, []);

  useEffect(() => {
    if (!editingId) {
      setForm(emptyForm);
      return;
    }

    const editing = branches.find((b) => b._id === editingId) ?? null;
    if (!editing) return;
    setForm({ name: editing.name, address: editing.address, phone: editing.phone ?? "" });
  }, [editingId, branches]);

  async function selectBranch(branchId: string) {
    setErrors([]);
    try {
      const res = await fetch("/api/auth/select-branch", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ branchId }),
      });

      if (!res.ok) {
        const data = await res.json();
        setErrors(data.errors ?? ["Gagal memilih cabang"]);
        return;
      }

      // redirect to root so proxy will forward to the selected business dashboard
      window.location.href = "/";
    } catch {
      setErrors(["Jaringan bermasalah"]);
    }
  }

  async function submitBranch(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setErrors([]);
    try {
      const res = await fetch(editingId ? `/api/branches/${editingId}` : "/api/branches", {
        method: editingId ? "PATCH" : "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        setErrors(data.errors ?? [editingId ? "Gagal mengupdate cabang" : "Gagal menambah cabang"]);
        return;
      }

      setEditingId(null);
      setForm(emptyForm);
      // if we created a new branch, server auto-selected it via cookie — navigate to root so proxy redirects to dashboard
      if (!editingId) {
        window.location.href = "/";
        return;
      }
      await loadBranches();
    } catch {
      setErrors(["Jaringan bermasalah"]);
    } finally {
      setSaving(false);
    }
  }

  async function deleteBranch(id: string) {
    setConfirmDeleteId(id);
  }

  async function confirmDelete() {
    if (!confirmDeleteId) return;
    setErrors([]);
    setSaving(true);
    try {
      const res = await fetch(`/api/branches/${confirmDeleteId}`, { method: "DELETE", credentials: "include" });
      if (!res.ok) {
        const data = await res.json();
        setErrors(data.errors ?? ["Gagal menghapus cabang"]);
        return;
      }
      if (editingId === confirmDeleteId) setEditingId(null);
      setConfirmDeleteId(null);
      await loadBranches();
    } catch {
      setErrors(["Jaringan bermasalah"]);
    } finally {
      setSaving(false);
    }
  }

  function cancelDelete() {
    setConfirmDeleteId(null);
  }

  return (
    <div className="min-h-screen bg-[#f6f7f4] px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-semibold text-slate-900">Pilih Cabang</h1>
          <p className="mt-1 text-sm text-slate-500">Pilih cabang yang ingin Anda kelola saat ini.</p>

          {errors.length > 0 && (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              <ul className="list-disc pl-4">
                {errors.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          )}

          {loading && <div className="mt-4 text-sm text-slate-500">Memuat cabang...</div>}

          {!loading && branches.length === 0 && <div className="mt-4 text-sm text-slate-500">Belum ada cabang.</div>}

          <form onSubmit={submitBranch} className="mt-4 rounded-xl border p-4">
            <div className="grid gap-3">
              <label className="text-sm">
                Nama Cabang
                <input value={form.name} onChange={(e) => setForm((c) => ({ ...c, name: e.target.value }))} className="w-full rounded-md border px-3 py-2 mt-1" />
              </label>
              <label className="text-sm">
                Alamat
                <input value={form.address} onChange={(e) => setForm((c) => ({ ...c, address: e.target.value }))} className="w-full rounded-md border px-3 py-2 mt-1" />
              </label>
              <label className="text-sm">
                Telepon
                <input value={form.phone} onChange={(e) => setForm((c) => ({ ...c, phone: e.target.value }))} className="w-full rounded-md border px-3 py-2 mt-1" />
              </label>
              <div className="flex gap-2">
                <button type="submit" disabled={saving} className="rounded-xl bg-emerald-600 px-3 py-2 text-sm font-semibold text-white">
                  {saving ? "Menyimpan..." : editingId ? "Simpan Perubahan" : "Tambah Cabang"}
                </button>
                {editingId && (
                  <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }} className="rounded-xl border px-3 py-2 text-sm font-semibold">
                    Batal
                  </button>
                )}
              </div>
            </div>
          </form>

          <div className="mt-4 grid gap-3">
            {branches.map((b) => (
              <div key={b._id} className="flex items-center justify-between rounded-xl border p-3">
                <div>
                  <div className="font-semibold text-slate-900">{b.name}</div>
                  <div className="text-sm text-slate-500">{b.address}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => selectBranch(b._id)} className="rounded-xl bg-emerald-600 px-3 py-2 text-sm font-semibold text-white">Pilih</button>
                  <button onClick={() => setEditingId(b._id)} className="rounded-xl border px-3 py-2 text-sm font-semibold">Edit</button>
                  <button onClick={() => deleteBranch(b._id)} className="rounded-xl border border-red-200 px-3 py-2 text-sm font-semibold text-red-700">Hapus</button>
                </div>
              </div>
            ))}
          </div>
          {/* Confirm delete modal */}
          {confirmDeleteId && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
              <div className="rounded-xl bg-white p-6 shadow-lg max-w-sm w-full">
                <h3 className="text-lg font-semibold">Hapus Cabang</h3>
                <p className="mt-2 text-sm text-slate-600">Anda yakin ingin menghapus cabang ini? Tindakan ini tidak dapat dikembalikan.</p>
                <div className="mt-4 flex justify-end gap-2">
                  <button onClick={cancelDelete} className="rounded-xl border px-3 py-2">Batal</button>
                  <button onClick={confirmDelete} className="rounded-xl bg-red-600 px-3 py-2 text-white">Hapus</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
