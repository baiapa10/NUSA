import { cookies } from "next/headers";
import { redirect, notFound } from "next/navigation";
import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongoDb";
import { BusinessModel } from "@/server/models";
import { verifyToken } from "@/server/helpers/jwt";

type TokenPayload = { id: string; email?: string };

type DashboardParams = {
  params: Promise<{ businessId: string }>;
};

export default async function BusinessDashboardPage({ params }: DashboardParams) {
  const { businessId } = await params;
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;
  const selectedBusinessId = cookieStore.get("business_id")?.value;

  if (!token) {
    redirect("/login");
  }

  if (!selectedBusinessId) {
    redirect("/select-business");
  }

  if (selectedBusinessId !== businessId) {
    redirect(`/dashboard/${selectedBusinessId}`);
  }

  const payload = verifyToken<TokenPayload>(token);
  const ownerId = new ObjectId(payload.id);
  const currentBusinessId = new ObjectId(businessId);

  getDB();
  const business = await BusinessModel.findByIdAndOwner(currentBusinessId, ownerId);

  if (!business) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#f6f7f4] px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-6">
        <section className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-[0_25px_60px_-40px_rgba(16,24,40,0.45)]">
          <p className="text-xs uppercase tracking-[0.2em] text-emerald-600">Dashboard Bisnis</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">{business.name}</h1>
          <p className="mt-2 text-sm text-slate-500">Kelola data dan laporan untuk bisnis ini.</p>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {[
            { label: "Status", value: "Aktif" },
            { label: "Cabang", value: "0" },
            { label: "Transaksi Hari Ini", value: "0" },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{item.label}</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">{item.value}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Informasi Usaha</h2>
            <dl className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="flex items-start justify-between gap-4">
                <dt>Nama</dt>
                <dd className="font-medium text-slate-900">{business.name}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt>Telepon</dt>
                <dd className="font-medium text-slate-900">{business.phone}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt>Alamat</dt>
                <dd className="max-w-sm text-right font-medium text-slate-900">{business.address}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Aksi Cepat</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                "Kelola branch",
                "Tambah kategori",
                "Input produk",
                "Lihat laporan",
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}