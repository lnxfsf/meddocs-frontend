import Sidebar from "@/components/Sidebar";
import { requireAuth } from "@/lib/auth";


//  



export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await requireAuth();

  return (
    <div className="flex min-h-screen w-full overflow-x-hidden">
      <Sidebar email={user.email}/>

      <main className="min-w-0 flex-1 p-4 pt-20 md:p-8 md:w-[calc(100%-16rem)] md:ml-64">

        {children}
      </main>
    </div>
  );
}