import Link from "next/link";
import LogoutButton from "./LogoutButton";

type SidebarProps = {
  email: string;
};
const navigation = [
  { name: "Dashboard", href: "/" },
  { name: "Documents", href: "/documents" },
  { name: "AI Analysis", href: "/analysis" },
  { name: "Settings", href: "/settings" },
];

export default function Sidebar({ email }: SidebarProps) {
  return (
    <aside className="flex h-screen w-64 flex-col border-r border-slate-200 bg-white p-6">
      <h1 className="text-2xl font-bold text-blue-700">
        MedDocs AI
      </h1>

      <p className="mt-1 text-sm text-slate-500">
        Medical workspace
      </p>

      <nav className="mt-10 flex flex-col gap-2">
        {navigation.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="rounded-lg px-4 py-3 text-sm font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-700"
          >
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="mt-auto border-t border-slate-200 pt-5">
        <p className="text-sm font-medium text-slate-800">
          {email}
        </p>
        <p className="text-xs text-slate-500">
          Your workspace
        </p>

        <LogoutButton />
      </div>
    </aside>
  );
}