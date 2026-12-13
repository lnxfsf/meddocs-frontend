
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
      { name: "Dashboard", href: "/", icon: "◫" },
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
  const pathname = usePathname();

  return (
    <aside
      className={`sticky top-0 flex h-screen shrink-0 flex-col border-r border-slate-200 bg-white p-4 transition-all duration-300 ${
        collapsed ? "w-[72px]" : "w-64"
      }`}
    >
      {/* Logo */}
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

      {/* Navigation */}
      <nav className="mt-10 flex flex-col gap-7">
        {sections.map((section) => (
          <div key={section.title}>
            {!collapsed && (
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
                    title={collapsed ? item.name : undefined}
                    className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                      active
                        ? "bg-blue-50 text-blue-700"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    } ${collapsed ? "justify-center" : ""}`}
                  >
                    <span className="text-lg">{item.icon}</span>

                    {!collapsed && <span>{item.name}</span>}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User section */}
      <div className="mt-auto border-t border-slate-200 pt-5">
        {!collapsed && (
          <>
            <p className="truncate text-sm font-medium text-slate-800">
              {email}
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Your workspace
            </p>

            <LogoutButton />
          </>
        )}
      </div>
    </aside>
  );
}
