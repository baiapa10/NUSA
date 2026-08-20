"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  label: string;
  href: string;
};

const navGroups: { title: string; items: NavItem[] }[] = [
  {
    title: "Menu Utama",
    items: [
      { label: "Dashboard", href: "/dashboard" },
    ],
  },
  {
    title: "Data",
    items: [
      { label: "Kategori", href: "/categories" },
      { label: "Pelanggan", href: "/customers" },
      { label: "Supplier", href: "/suppliers" },
      { label: "Produk", href: "/products" },
    ],
  },
  {
    title: "Laporan",
    items: [
      { label: "Laba Rugi", href: "/reports/profit" },
      { label: "Arus Kas", href: "/reports/cashflow" },
      { label: "Stok", href: "/reports/stock" },
    ],
  },
  {
    title: "Pengaturan",
    items: [
      { label: "Pengaturan Bisnis", href: "/settings" },
      { label: "Pengguna", href: "/users" },
    ],
  },
];

type SidebarProps = {
  role?: string | null;
};

export default function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();

  const ownerItems = role === "owner" ? [
    {
      title: "Usaha",
      items: [
        { label: "Select Business", href: "/select-business" },
        { label: "Select Branch", href: "/select-branch" },
      ],
    },
  ] : [];

  return (
    <aside className="hidden h-screen w-64 flex-col border-r border-emerald-100 bg-[#0f1f1b] px-4 py-6 text-white lg:flex">
      <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-3 py-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400 text-sm font-semibold text-emerald-950">
          NU
        </div>
        <div>
          <p className="text-sm font-semibold">NUSA</p>
          <p className="text-xs text-emerald-100/80">Neraca Usaha</p>
        </div>
      </div>

      <div className="mt-6 space-y-6 overflow-y-auto pr-2">
        {navGroups.map((group) => (
          <div key={group.title}>
            <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-emerald-100/60">
              {group.title}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm transition ${
                      isActive
                        ? "bg-emerald-500/20 text-emerald-100"
                        : "text-emerald-100/80 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-emerald-100/50">›</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}

        {ownerItems.map((group) => (
          <div key={group.title}>
            <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-emerald-100/60">
              {group.title}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm transition ${
                      isActive
                        ? "bg-emerald-500/20 text-emerald-100"
                        : "text-emerald-100/80 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-emerald-100/50">›</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto rounded-2xl bg-white/10 px-3 py-3">
        <p className="text-xs text-emerald-100/70">Signed in as</p>
        <p className="text-sm font-semibold capitalize">{role}</p>
        <p className="mt-1 text-xs text-emerald-100/50">
          Menu select-business hanya untuk owner.
        </p>
        <Link href="/logout" className="mt-3 inline-block text-xs text-emerald-200">
          Logout
        </Link>
      </div>
    </aside>
  );
}
