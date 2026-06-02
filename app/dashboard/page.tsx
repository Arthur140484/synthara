import React from "react";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Plus, Users, Sparkles, ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { count: characterCount } = await supabase
    .from("characters")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user!.id);

  const { count: contentCount } = await supabase
    .from("character_contents")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user!.id);

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-black text-[#F0F0FF]">Dashboard</h1>
        <p className="text-[#6B6B80] text-sm mt-1">Manage your AI characters and content</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        <StatCard label="Characters" value={characterCount ?? 0} icon={Users} />
        <StatCard label="Content pieces" value={contentCount ?? 0} icon={Sparkles} />
        <StatCard label="Voices cloned" value={0} icon={Sparkles} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link href="/dashboard/personagens/novo"
          className="group bg-[#13131A] border border-[#1E1E2A] hover:border-[#8B5CF6] rounded-2xl p-6 transition-all">
          <div className="w-10 h-10 bg-[#8B5CF6]/15 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#8B5CF6]/25 transition-colors">
            <Plus size={20} className="text-[#A78BFA]" />
          </div>
          <h3 className="font-bold text-[#F0F0FF] mb-1">New Character</h3>
          <p className="text-sm text-[#6B6B80]">Generate a new AI influencer from a prompt</p>
          <div className="flex items-center gap-1 text-[#8B5CF6] text-xs font-semibold mt-4 group-hover:gap-2 transition-all">
            Get started <ArrowRight size={12} />
          </div>
        </Link>

        <Link href="/dashboard/personagens"
          className="group bg-[#13131A] border border-[#1E1E2A] hover:border-[#8B5CF6] rounded-2xl p-6 transition-all">
          <div className="w-10 h-10 bg-[#8B5CF6]/15 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#8B5CF6]/25 transition-colors">
            <Users size={20} className="text-[#A78BFA]" />
          </div>
          <h3 className="font-bold text-[#F0F0FF] mb-1">My Characters</h3>
          <p className="text-sm text-[#6B6B80]">View and manage all your AI influencers</p>
          <div className="flex items-center gap-1 text-[#8B5CF6] text-xs font-semibold mt-4 group-hover:gap-2 transition-all">
            View all <ArrowRight size={12} />
          </div>
        </Link>
      </div>
    </main>
  );
}

function StatCard({ label, value, icon: Icon }: { label: string; value: number; icon: React.ElementType }) {
  return (
    <div className="bg-[#13131A] border border-[#1E1E2A] rounded-2xl p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-[#6B6B80] font-semibold uppercase tracking-wide">{label}</span>
        <Icon size={14} className="text-[#6B6B80]" />
      </div>
      <p className="text-3xl font-black text-[#F0F0FF]">{value}</p>
    </div>
  );
}
