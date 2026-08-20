"use client";

import { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "./Sidebar";

const HIDE_SIDEBAR_PREFIXES = ["/login", "/register", "/logout", "/select-business"]; 

type AppShellProps = {
  children: ReactNode;
  role?: string | null;
};

export default function AppShell({ children, role }: AppShellProps) {
  const pathname = usePathname();
  const hideSidebar = HIDE_SIDEBAR_PREFIXES.some((prefix) => pathname.startsWith(prefix));
  const showSidebar = pathname.startsWith("/dashboard");

  if (hideSidebar) {
    return <>{children}</>;
  }

  if (!showSidebar) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-[#f6f7f4]">
      <Sidebar role={role} />
      <main className="flex-1 px-6 py-6 lg:px-10">{children}</main>
    </div>
  );
}
