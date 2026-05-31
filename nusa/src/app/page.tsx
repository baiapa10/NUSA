export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center bg-[#f6f7f4]">
      <div className="rounded-3xl border border-emerald-100 bg-white px-10 py-8 text-center shadow-[0_25px_60px_-40px_rgba(16,24,40,0.45)]">
        <p className="text-xs uppercase tracking-[0.2em] text-emerald-600">NUSA</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">Home</h1>
        <p className="mt-2 text-sm text-slate-500">Selamat datang di dashboard NUSA.</p>
      </div>
    </div>
  );
}
