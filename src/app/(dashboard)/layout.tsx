import Sidebar from "@/components/Sidebar";
import { requireAuth } from "@/lib/auth";


export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await requireAuth();

  return (
    <div className="flex min-h-screen">
      <Sidebar email={user.email}/>

      <main className="min-w-0 flex-1 p-8">
        {children}
      </main>
    </div>
  );
}