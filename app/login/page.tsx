"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase, hasSupabaseCreds } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    if (!hasSupabaseCreds) {
      // Mock login for demo purposes
      setTimeout(() => {
        setLoading(false);
        setSuccessMsg("Logged in successfully! Redirecting...");
        if (typeof window !== "undefined") {
          localStorage.setItem("saynity_mock_user", JSON.stringify({ email }));
          window.location.href = "/dashboard";
        }
      }, 800);
      return;
    }

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });
        if (error) throw error;
        setSuccessMsg("Check your email for the confirmation link!");
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        setSuccessMsg("Logged in successfully! Redirecting...");
        setTimeout(() => {
          window.location.href = "/dashboard";
        }, 1000);
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (!hasSupabaseCreds) {
      // Mock Google login
      if (typeof window !== "undefined") {
        localStorage.setItem(
          "saynity_mock_user",
          JSON.stringify({ email: "google-user@company.com", name: "Google User" })
        );
        window.location.href = "/dashboard";
      }
      return;
    }

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (error) throw error;
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to start Google login.");
    }
  };

  return (
    <div className="bg-[#060a07] text-[#dfe4dc] min-h-screen font-body-md flex flex-col justify-center items-center px-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute -top-40 w-96 h-96 bg-primary/10 blur-[120px] rounded-full"></div>
      <div className="absolute -bottom-40 w-96 h-96 bg-accent-purple/5 blur-[120px] rounded-full"></div>

      {/* Brand logo */}
      <Link href="/" className="flex items-center gap-2 font-headline-sm font-bold text-on-surface mb-8 relative z-10">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center emerald-glow">
          <svg className="w-5 h-5 text-on-primary" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z"/>
          </svg>
        </div>
        <span className="text-2xl tracking-tight">Saynity</span>
      </Link>

      {/* Auth Card */}
      <div className="w-full max-w-md glass-card p-8 rounded-2xl space-y-6 relative z-10">
        <div className="text-center space-y-1">
          <h2 className="text-xl font-bold text-on-surface">
            {isSignUp ? "Create your account" : "Welcome back"}
          </h2>
          <p className="text-xs text-on-surface-variant">
            {isSignUp ? "Start writing awkward work messages with confidence." : "Sign in to manage your communication templates."}
          </p>
        </div>

        {errorMsg && (
          <div className="p-3.5 bg-error/10 border border-error/20 text-error text-xs rounded-lg text-center font-medium">
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div className="p-3.5 bg-primary/10 border border-primary/20 text-primary text-xs rounded-lg text-center font-medium">
            {successMsg}
          </div>
        )}

        {/* Email form */}
        <form onSubmit={handleEmailAuth} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-label-bold text-on-surface-variant block uppercase tracking-wider">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-surface-deep/50 border border-outline-variant/30 rounded-lg px-4 py-3 text-on-surface focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all text-sm"
              placeholder="you@company.com"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-label-bold text-on-surface-variant block uppercase tracking-wider">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-surface-deep/50 border border-outline-variant/30 rounded-lg px-4 py-3 text-on-surface focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all text-sm"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-primary text-on-primary font-bold text-sm rounded-xl hover:brightness-110 active:scale-[0.98] transition-all emerald-glow cursor-pointer disabled:opacity-50"
          >
            {loading ? "Authenticating..." : isSignUp ? "Create Account" : "Sign In"}
          </button>
        </form>

        <div className="flex items-center gap-4 py-1">
          <div className="flex-1 h-px bg-outline-variant/20"></div>
          <span className="text-[10px] uppercase font-bold text-on-surface-variant/40">or</span>
          <div className="flex-1 h-px bg-outline-variant/20"></div>
        </div>

        {/* Google OAuth trigger */}
        <button
          onClick={handleGoogleLogin}
          className="w-full py-3 bg-white hover:bg-gray-100 text-gray-800 font-bold text-sm rounded-xl transition-all flex items-center justify-center gap-3 cursor-pointer shadow"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            ></path>
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            ></path>
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z"
              fill="#FBBC05"
            ></path>
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            ></path>
          </svg>
          Continue with Google
        </button>

        <div className="text-center text-xs text-on-surface-variant/80">
          <span>
            {isSignUp ? "Already have an account?" : "New to Saynity?"}{" "}
          </span>
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-primary hover:underline font-semibold cursor-pointer"
          >
            {isSignUp ? "Sign In" : "Create one now"}
          </button>
        </div>
      </div>
    </div>
  );
}
