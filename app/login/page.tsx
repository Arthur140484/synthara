"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Sparkles, Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) { setError(error.message); setLoading(false); return; }
    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-10 h-10 bg-[#8B5CF6] rounded-xl flex items-center justify-center mx-auto mb-4">
            <Sparkles size={18} className="text-white" />
          </div>
          <h1 className="text-2xl font-black text-[#F0F0FF]">Welcome back</h1>
          <p className="text-sm text-[#6B6B80] mt-1">Sign in to your Synthara account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-[#6B6B80] uppercase tracking-wide">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              className="mt-1.5 w-full bg-[#13131A] border border-[#1E1E2A] rounded-xl px-4 py-3 text-sm text-[#F0F0FF] placeholder-[#6B6B80] focus:outline-none focus:border-[#8B5CF6] transition"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#6B6B80] uppercase tracking-wide">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              className="mt-1.5 w-full bg-[#13131A] border border-[#1E1E2A] rounded-xl px-4 py-3 text-sm text-[#F0F0FF] placeholder-[#6B6B80] focus:outline-none focus:border-[#8B5CF6] transition"
            />
          </div>

          {error && <p className="text-xs text-red-400 bg-red-400/10 px-3 py-2 rounded-lg">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#8B5CF6] text-white font-bold py-3 rounded-xl hover:bg-[#7C3AED] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : null}
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <p className="text-center text-sm text-[#6B6B80] mt-6">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="text-[#A78BFA] font-semibold hover:underline">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
