import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import LogoutButton from "./LogoutButton";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const email = user.email ?? "";
  const initial = email.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-[#0A0A0F]">
      <header className="border-b border-[#1E1E2A] px-6 py-0 sticky top-0 z-40 bg-[#0A0A0F]/95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between h-14">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#8B5CF6] rounded-md flex items-center justify-center">
              <Sparkles size={12} className="text-white" />
            </div>
            <span className="font-bold text-sm tracking-tight text-[#F0F0FF]">Synthara</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <NavLink href="/dashboard" label="Home" />
            <NavLink href="/dashboard/personagens" label="Characters" />
          </nav>

          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-[#8B5CF6]/20 border border-[#8B5CF6]/30 flex items-center justify-center">
              <span className="text-[11px] font-bold text-[#A78BFA]">{initial}</span>
            </div>
            <LogoutButton />
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="text-sm text-[#6B6B80] hover:text-[#F0F0FF] transition-colors">
      {label}
    </Link>
  );
}
