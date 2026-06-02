"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { Sparkles, Loader2 } from "lucide-react";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${location.origin}/auth/callback` },
    });
    if (error) { setError(error.message); setLoading(false); return; }
    setDone(true);
  }

  if (done) return (
    <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center px-4 text-center">
      <div>
        <div className="w-12 h-12 bg-[#8B5CF6]/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Sparkles size={20} className="text-[#A78BFA]" />
        </div>
        <h2 className="text-xl font-bold text-[#F0F0FF] mb-2">Check your email</h2>
        <p className="text-sm text-[#6B6B80]">We sent a confirmation link to <strong className="text-[#F0F0FF]">{email}</strong></p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-10 h-10 bg-[#8B5CF6] rounded-xl flex items-center justify-center mx-auto mb-4">
            <Sparkles size={18} className="text-white" />
          </div>
          <h1 className="text-2xl font-black text-[#F0F0FF]">Create account</h1>
          <p className="text-sm text-[#6B6B80] mt-1">Start creating AI influencers for free</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-[#6B6B80] uppercase tracking-wide">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com"
              className="mt-1.5 w-full bg-[#13131A] border border-[#1E1E2A] rounded-xl px-4 py-3 text-sm text-[#F0F0FF] placeholder-[#6B6B80] focus:outline-none focus:border-[#8B5CF6] transition" />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#6B6B80] uppercase tracking-wide">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="min. 8 characters"
              className="mt-1.5 w-full bg-[#13131A] border border-[#1E1E2A] rounded-xl px-4 py-3 text-sm text-[#F0F0FF] placeholder-[#6B6B80] focus:outline-none focus:border-[#8B5CF6] transition" />
          </div>
          {error && <p className="text-xs text-red-400 bg-red-400/10 px-3 py-2 rounded-lg">{error}</p>}
          <button type="submit" disabled={loading}
            className="w-full bg-[#8B5CF6] text-white font-bold py-3 rounded-xl hover:bg-[#7C3AED] transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
            {loading && <Loader2 size={16} className="animate-spin" />}
            {loading ? "Creating account…" : "Create account"}
          </button>
        </form>

        <p className="text-center text-sm text-[#6B6B80] mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-[#A78BFA] font-semibold hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
