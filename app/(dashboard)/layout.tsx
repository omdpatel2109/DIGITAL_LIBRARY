//layout which contain header and sidebar for dashboard pages (all the pages which available after login and in sidebar)

import SideBar from "@/components/SideBar";
import Header from "@/components/Header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen w-full bg-gray-100 dark:bg-slate-950 overflow-hidden">
      <div className="relative z-20">
        <SideBar />
    </div>
      <div className="flex flex-1 flex-col min-w-0">
        <div className="relative z-10 ">
            <Header />
        </div>
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}