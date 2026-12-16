
"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import LogoutButton from "./LogoutButton";

type SidebarProps = {
  email: string;
};

const sections = [
  {
    title: "WORKSPACE",
    items: [
      { name: "Dashboard", href: "/dashboard", icon: "◫" },
      { name: "Documents", href: "/documents", icon: "▤" },
    ],
  },
  {
    title: "AI INTELLIGENCE",
    items: [
      { name: "AI Analysis", href: "/analysis", icon: "✦" },
      { name: "AI Chat", href: "/chat", icon: "◉" },
    ],
  },
  {
    title: "SYSTEM",
    items: [
      { name: "Settings", href: "/settings", icon: "⚙" },
    ],
  },
];

export default function Sidebar({ email }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const navigation = (isCollapsed: boolean, isMobile = false) => (
    <>
      <nav className="mt-10 flex flex-col gap-7">
        {sections.map((section) => (
          <div key={section.title}>
            {!isCollapsed && (
              <p className="mb-3 px-3 text-[10px] font-semibold tracking-widest text-slate-400">
                {section.title}
              </p>
            )}

            <div className="flex flex-col gap-1">
              {section.items.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    title={isCollapsed ? item.name : undefined}
                    onClick={() => {
                      if (isMobile) setMobileOpen(false);
                    }}
                    className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${active
                        ? "bg-blue-50 text-blue-700"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      } ${isCollapsed ? "justify-center" : ""}`}
                  >
                    <span className="text-lg">{item.icon}</span>
                    {!isCollapsed && <span>{item.name}</span>}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="mt-auto border-t border-slate-200 pt-5">
        <p className="truncate text-sm font-medium text-slate-800">
          {email}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Your workspace
        </p>
        <LogoutButton />
      </div>
    </>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={`fixed left-0 top-0 z-30 hidden h-screen shrink-0 flex-col border-r border-slate-200 bg-white p-4 transition-all duration-300 md:flex ${collapsed ? "w-[72px]" : "w-64"
          }`}
      >
        <div className="flex items-center justify-between">
          {!collapsed && (
            <h1 className="text-xl font-bold text-blue-700">
              MedDocs AI
            </h1>
          )}

          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? "☰" : "✕"}
          </button>
        </div>

        {!collapsed && (
          <p className="mt-2 text-sm text-slate-500">
            Medical workspace
          </p>
        )}

        {navigation(collapsed)}
      </aside>

      {/* Mobile top bar */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-5 md:hidden">
        <h1 className="text-lg font-bold text-blue-700">
          MedDocs AI
        </h1>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="rounded-lg p-2 text-slate-700 transition hover:bg-slate-100"
          aria-label="Open navigation"
          aria-expanded={mobileOpen}
        >
          <span className="text-2xl">☰</span>
        </button>
      </header>


      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-all duration-300 ${mobileOpen
            ? "visible bg-slate-900/40"
            : "invisible bg-transparent pointer-events-none"
          }`}
        onClick={() => setMobileOpen(false)}
      >
        <aside
          className={`fixed inset-y-0 left-0 flex h-[100dvh] w-72 max-w-[85vw] flex-col overflow-y-auto bg-white p-4 shadow-xl transition-transform duration-300 ease-in-out ${mobileOpen ? "translate-x-0" : "-translate-x-full"
            }`}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-blue-700">
              MedDocs AI
            </h1>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
              aria-label="Close navigation"
            >
              ✕
            </button>
          </div>

          <p className="mt-2 text-sm text-slate-500">
            Medical workspace
          </p>

          {navigation(false, true)}
        </aside>
      </div>

    </>
  );
}
