"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  ClipboardList,
  LayoutDashboard,
  Target,
  Users,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/people", label: "People", icon: Users },
  { href: "/goals", label: "Goals", icon: Target },
  { href: "/appraisals", label: "Appraisals", icon: ClipboardList },
];

export function AppShell({
  children,
  envReady,
}: {
  children: ReactNode;
  envReady: boolean;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen min-w-[1280px] bg-slate-100">
      <aside className="flex w-60 shrink-0 flex-col bg-slate-900 text-slate-200">
        <div className="border-b border-slate-800 px-5 py-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
            PMS
          </p>
          <p className="mt-1 text-base font-semibold text-white">
            Performance
          </p>
        </div>
        <nav className="flex flex-1 flex-col gap-1 p-3">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/" || pathname === "/hr"
                : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
                  active
                    ? "bg-slate-800 text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-slate-800 px-4 py-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            {envReady ? "Supabase connected" : "Desktop demo mode"}
          </div>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center justify-between border-b border-slate-200 bg-white px-8">
          <p className="text-sm font-medium text-slate-700">
            HR Admin · Chrome desktop
          </p>
          <p className="text-sm text-slate-500">Q3 2026 Appraisal Cycle</p>
        </header>
        <main className="flex-1 overflow-auto px-8 py-8">{children}</main>
      </div>
    </div>
  );
}
