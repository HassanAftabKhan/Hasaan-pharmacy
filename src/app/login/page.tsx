"use client";

import { Pill, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center p-4">
      {/* Absolute positioning to bypass the layout wrapper constraints visually if needed, but flex-center handles it nicely */}
      <div className="w-full max-w-md absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
        <div className="bg-card border border-border rounded-2xl shadow-2xl p-8 w-full max-w-md">
          <div className="flex flex-col items-center mb-8">
            <div className="bg-primary/10 p-4 rounded-full mb-4">
              <Pill className="h-12 w-12 text-primary" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Hassan Pharmacy</h1>
            <p className="text-muted-foreground text-sm mt-2">Welcome back! Please enter your details.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Email</label>
              <input 
                type="email" 
                className="w-full border border-border rounded-xl px-4 py-3 bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" 
                placeholder="admin@pharmsync.com" 
                defaultValue="admin@pharmsync.com"
                required
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-foreground">Password</label>
                <Link href="#" className="text-xs text-primary hover:underline">Forgot password?</Link>
              </div>
              <input 
                type="password" 
                className="w-full border border-border rounded-xl px-4 py-3 bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" 
                placeholder="••••••••" 
                defaultValue="password123"
                required
              />
            </div>
            
            <button 
              type="submit" 
              className="w-full bg-primary text-primary-foreground py-3.5 rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center mt-6"
            >
              Sign In
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-border flex items-center justify-center text-sm text-muted-foreground">
            <ShieldCheck className="h-4 w-4 mr-2" />
            Secure Encrypted Connection
          </div>
        </div>
      </div>

      {/* Decorative background blur to make it feel premium */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] -z-10"></div>
    </div>
  );
}
