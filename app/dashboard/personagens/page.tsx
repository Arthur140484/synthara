import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Plus, Mic, Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function PersonagensPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: characters } = await supabase
    .from("characters")
    .select("*")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false });

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black text-[#F0F0FF]">Characters</h1>
          <p className="text-sm text-[#6B6B80] mt-1">Your AI influencer roster</p>
        </div>
        <Link href="/dashboard/personagens/novo"
          className="flex items-center gap-2 bg-[#8B5CF6] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#7C3AED] transition-colors">
          <Plus size={16} /> New Character
        </Link>
      </div>

      {!characters || characters.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {characters.map((c) => <CharacterCard key={c.id} character={c} />)}
        </div>
      )}
    </main>
  );
}

function EmptyState() {
  return (
    <div className="text-center py-20 border-2 border-dashed border-[#1E1E2A] rounded-2xl">
      <div className="w-14 h-14 bg-[#8B5CF6]/15 rounded-2xl flex items-center justify-center mx-auto mb-4">
        <Sparkles size={28} className="text-[#A78BFA]" />
      </div>
      <h2 className="text-lg font-bold text-[#F0F0FF] mb-2">No characters yet</h2>
      <p className="text-sm text-[#6B6B80] mb-6 max-w-xs mx-auto">
        Create your first AI influencer with a unique face, personality, and voice.
      </p>
      <Link href="/dashboard/personagens/novo"
        className="inline-flex items-center gap-2 bg-[#8B5CF6] text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:bg-[#7C3AED] transition-colors">
        <Plus size={16} /> Create First Character
      </Link>
    </div>
  );
}

function CharacterCard({ character }: { character: Record<string, string> }) {
  return (
    <Link href={`/dashboard/personagens/${character.id}`} className="group block">
      <div className="bg-[#13131A] rounded-2xl overflow-hidden border border-[#1E1E2A] hover:border-[#8B5CF6] hover:shadow-xl hover:shadow-[#8B5CF6]/5 transition-all">
        <div className="aspect-[3/4] bg-[#0D0D14] relative overflow-hidden">
          {character.selected_image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={character.selected_image_url} alt={character.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Sparkles size={40} className="text-[#1E1E2A]" />
            </div>
          )}
          <div className="absolute top-3 left-3">
            <span className="bg-[#8B5CF6] text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
              {character.niche}
            </span>
          </div>
          {character.voice_name && (
            <div className="absolute bottom-3 right-3 bg-[#0A0A0F]/80 backdrop-blur-sm rounded-full p-1.5">
              <Mic size={12} className="text-[#A78BFA]" />
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-bold text-[#F0F0FF] text-sm">{character.name}</h3>
          <p className="text-xs text-[#6B6B80] mt-0.5 line-clamp-2">{character.personality}</p>
        </div>
      </div>
    </Link>
  );
}
