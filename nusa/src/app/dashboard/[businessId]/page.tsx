import { cookies } from "next/headers";
import { redirect, notFound } from "next/navigation";
import { ObjectId } from "mongodb";
import { getDB } from "@/lib/mongoDb";
import { BusinessModel, BranchModel, SaleModel, StockBalanceModel } from "@/server/models";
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

  // load branches summary
  const branches = await BranchModel.getCollection().find({ businessId: currentBusinessId }).toArray();
  const selectedBranchId = cookieStore.get("branch_id")?.value;
  const selectedBranch = selectedBranchId ? await BranchModel.findById(new ObjectId(selectedBranchId)) : null;

  // load latest sales and stock summary for selected branch
  let latestSales: any[] = [];
  let topStock: any[] = [];
  if (selectedBranch) {
    latestSales = await SaleModel.getCollection()
      .find({ branchId: selectedBranch._id })
      .sort({ date: -1 })
      .limit(5)
      .toArray();

    // aggregate top stock by qty joining products
    topStock = await StockBalanceModel.getCollection()
      .aggregate([
        { $match: { branchId: selectedBranch._id } },
        { $lookup: { from: "products", localField: "productId", foreignField: "_id", as: "product" } },
        { $unwind: { path: "$product", preserveNullAndEmptyArrays: true } },
        { $project: { productId: 1, qty: 1, productName: "$product.name" } },
        { $sort: { qty: -1 } },
        { $limit: 5 },
      ])
      .toArray();
  }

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
            { label: "Cabang", value: String(branches.length) },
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
            <h2 className="text-lg font-semibold text-slate-900">Cabang Aktif</h2>
            <p className="mt-2 text-sm text-slate-500">{selectedBranch ? selectedBranch.name : "Belum memilih cabang"}</p>
            <div className="mt-4 flex gap-3">
              <a href="/select-branch" className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700">Ganti Cabang</a>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-semibold text-slate-900">Transaksi Terbaru</h3>
              {latestSales.length === 0 && <p className="mt-2 text-sm text-slate-500">Belum ada transaksi.</p>}
              <ul className="mt-3 divide-y">
                {latestSales.map((s) => (
                  <li key={s._id?.toString()} className="flex items-center justify-between py-3">
                    <div>
                      <div className="font-medium">{s.invoiceNumber}</div>
                      <div className="text-xs text-slate-500">{new Date(s.date).toLocaleString()}</div>
                    </div>
                    <div className="font-semibold text-slate-900">Rp {s.totalAmount.toLocaleString()}</div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-semibold text-slate-900">Stok Teratas</h3>
              {topStock.length === 0 && <p className="mt-2 text-sm text-slate-500">Belum ada data stok.</p>}
              <ul className="mt-3 divide-y">
                {topStock.map((p) => (
                  <li key={p.productId?.toString() ?? p._id?.toString()} className="flex items-center justify-between py-3">
                    <div>
                      <div className="font-medium">{p.productName ?? "-"}</div>
                    </div>
                    <div className="font-semibold text-slate-900">{p.qty}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}