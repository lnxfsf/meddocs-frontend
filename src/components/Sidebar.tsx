
"use client";

import Link from "next/link";
import { useState } from "react";
import LogoutButton from "./LogoutButton";

type SidebarProps = {
  email: string;
};

const navigation = [
  { name: "Dashboard", href: "/", icon: "◫" },
  { name: "Documents", href: "/documents", icon: "▤" },
  { name: "AI Analysis", href: "/analysis", icon: "✦" },
  { name: "Settings", href: "/settings", icon: "⚙" },
];

export default function Sidebar({ email }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`sticky top-0 flex h-screen shrink-0 flex-col border-r border-slate-200 bg-white p-4 transition-all duration-300 ${
        collapsed ? "w-[72px]" : "w-64"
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

      <nav className="mt-10 flex flex-col gap-2">
        {navigation.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            title={collapsed ? item.name : undefined}
            className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-700 ${
              collapsed ? "justify-center" : ""
            }`}
          >
            <span className="text-lg">{item.icon}</span>

            {!collapsed && <span>{item.name}</span>}
          </Link>
        ))}
      </nav>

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
