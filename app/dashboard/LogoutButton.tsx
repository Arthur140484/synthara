"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
  const router = useRouter();
  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
  }
  return (
    <button onClick={logout} className="text-[#6B6B80] hover:text-[#F0F0FF] transition-colors" title="Sign out">
      <LogOut size={15} />
    </button>
  );
}
