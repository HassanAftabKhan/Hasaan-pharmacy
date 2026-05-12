"use client";

import { usePathname } from "next/navigation";
import { Bell, Search, UserCircle } from "lucide-react";
import Link from "next/link";

export default function Header() {
  const pathname = usePathname();

  if (pathname === "/login") return null;

  return (
    <header className="fixed top-0 z-30 ml-64 w-[calc(100%-16rem)] border-b border-border bg-card/80 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between px-6">
        <div className="flex w-full max-w-md items-center rounded-full border border-border bg-background px-3 py-2 text-sm focus-within:ring-2 focus-within:ring-primary/20">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search medicines, patients, or invoices..."
            className="ml-2 w-full bg-transparent outline-none placeholder:text-muted-foreground"
          />
        </div>
        <div className="flex items-center space-x-4">
          <Link href="/notifications" className="relative rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive"></span>
          </Link>
          <div className="flex items-center space-x-2 pl-4 border-l border-border">
            <div className="flex flex-col text-right">
              <span className="text-sm font-medium leading-none">Admin User</span>
              <span className="text-xs text-muted-foreground mt-1">Super Store</span>
            </div>
            <UserCircle className="h-8 w-8 text-muted-foreground" />
          </div>
        </div>
      </div>
    </header>
  );
}
