"use client";

import { usePathname } from "next/navigation";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname === "/login";

  if (isLogin) {
    return <main className="min-h-screen bg-background relative overflow-hidden">{children}</main>;
  }

  return (
    <div className="flex bg-background min-h-screen">
      <Sidebar />
      <Header />
      <main className="flex-1 sm:ml-64 pt-16 min-h-screen pb-10">
        {children}
      </main>
    </div>
  );
}
