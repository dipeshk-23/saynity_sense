"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { User } from "@supabase/supabase-js";

export default function Header() {
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    if (typeof window !== "undefined") {
      window.location.href = "/";
    }
  };

  return (
    <header className="bg-surface/80 backdrop-blur-xl border-b border-outline-variant/10 top-0 z-50 sticky">
      <div className="flex justify-between items-center h-16 px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 font-headline-sm font-bold text-on-surface">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center emerald-glow">
              <svg className="w-5 h-5 text-on-primary" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z"/>
              </svg>
            </div>
            <span className="text-xl tracking-tight">Saynity</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/dashboard"
              className={`font-body-md text-sm transition-colors duration-200 ${
                pathname === "/dashboard" ? "text-primary font-bold border-b-2 border-primary pb-1" : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              App Demo
            </Link>
            <Link
              href="/history"
              className={`font-body-md text-sm transition-colors duration-200 ${
                pathname === "/history" ? "text-primary font-bold border-b-2 border-primary pb-1" : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              History
            </Link>
            <Link
              href="/pricing"
              className={`font-body-md text-sm transition-colors duration-200 ${
                pathname === "/pricing" ? "text-primary font-bold border-b-2 border-primary pb-1" : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              Pricing
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="hidden sm:inline text-xs text-on-surface-variant">
                {user.email}
              </span>
              <button
                onClick={handleSignOut}
                className="px-4 py-2 text-on-surface-variant hover:text-on-surface text-sm font-label-bold transition-all cursor-pointer"
              >
                Sign Out
              </button>
              <Link
                href="/dashboard"
                className="px-5 py-2 bg-primary text-on-primary rounded-full text-xs font-label-bold transition-all hover:brightness-110 active:scale-95 emerald-glow text-center"
              >
                Go to App
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="px-4 py-2 text-on-surface-variant hover:text-on-surface text-sm font-label-bold transition-all"
              >
                Sign In
              </Link>
              <Link
                href="/login"
                className="px-5 py-2 bg-primary text-on-primary rounded-full text-xs font-label-bold transition-all hover:brightness-110 active:scale-95 emerald-glow text-center"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
