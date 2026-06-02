import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Mic, Video, Image, FileText, Layers, Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

const CONTENT_TYPES = [
  { type: "reel", label: "Reel / TikTok", icon: Video, desc: "Vertical video with voiceover" },
  { type: "post", label: "Instagram Post", icon: Image, desc: "Square image with caption" },
  { type: "carousel", label: "Carousel", icon: Layers, desc: "Multi-slide content" },
  { type: "story", label: "Story", icon: Sparkles, desc: "9:16 vertical format" },
  { type: "presentation", label: "Presentation", icon: FileText, desc: "Slides with voiceover" },
];

export default async function CharacterDetailPage({ params }: { params: { id: string } }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: character } = await supabase
    .from("characters")
    .select("*")
    .eq("id", params.id)
    .eq("user_id", user!.id)
    .single();

  if (!character) notFound();

  const { data: contents } = await supabase
    .from("character_contents")
    .select("*")
    .eq("character_id", character.id)
    .order("created_at", { ascending: false })
    .limit(20);

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <Link href="/dashboard/personagens"
        className="inline-flex items-center gap-1.5 text-sm text-[#6B6B80] hover:text-[#F0F0FF] transition-colors mb-6">
        <ArrowLeft size={14} /> All Characters
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Character card */}
        <div className="lg:col-span-1">
          <div className="bg-[#13131A] rounded-2xl border border-[#1E1E2A] overflow-hidden sticky top-20">
            <div className="aspect-[3/4] bg-[#0D0D14]">
              {character.selected_image_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={character.selected_image_url} alt={character.name} className="w-full h-full object-cover" />
              )}
            </div>
            <div className="p-5 space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wide text-[#A78BFA] bg-[#8B5CF6]/10 px-2 py-0.5 rounded-full">
                {character.niche}
              </span>
              <h1 className="text-xl font-black text-[#F0F0FF]">{character.name}</h1>
              <p className="text-xs text-[#6B6B80]">{character.personality}</p>
              {character.voice_name && (
                <div className="flex items-center gap-2 pt-2 border-t border-[#1E1E2A]">
                  <Mic size={13} className="text-[#A78BFA]" />
                  <span className="text-xs text-[#6B6B80]">{character.voice_name}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Content creator */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-[#F0F0FF] mb-1">Create Content</h2>
            <p className="text-sm text-[#6B6B80]">Choose a format and add a script.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {CONTENT_TYPES.map(({ type, label, icon: Icon, desc }) => (
              <Link key={type}
                href={`/dashboard/personagens/${character.id}/conteudo?tipo=${type}`}
                className="group bg-[#13131A] rounded-xl border border-[#1E1E2A] p-4 hover:border-[#8B5CF6] hover:shadow-lg hover:shadow-[#8B5CF6]/5 transition-all">
                <div className="w-9 h-9 bg-[#8B5CF6]/10 group-hover:bg-[#8B5CF6]/20 rounded-xl flex items-center justify-center mb-3 transition-colors">
                  <Icon size={18} className="text-[#A78BFA]" />
                </div>
                <p className="text-sm font-bold text-[#F0F0FF]">{label}</p>
                <p className="text-xs text-[#6B6B80] mt-0.5">{desc}</p>
              </Link>
            ))}
          </div>

          {contents && contents.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-[#F0F0FF] mb-3">Recent Content</h3>
              <div className="space-y-2">
                {contents.map((c) => (
                  <div key={c.id} className="bg-[#13131A] rounded-xl border border-[#1E1E2A] p-4 flex items-center gap-4">
                    <div className="w-9 h-9 bg-[#8B5CF6]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <FileText size={14} className="text-[#A78BFA]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#F0F0FF] capitalize">{c.type}</p>
                      <p className="text-xs text-[#6B6B80] truncate">{c.script}</p>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      c.status === "done" ? "bg-green-500/15 text-green-400" :
                      c.status === "processing" ? "bg-yellow-500/15 text-yellow-400" :
                      c.status === "error" ? "bg-red-500/15 text-red-400" :
                      "bg-[#1E1E2A] text-[#6B6B80]"
                    }`}>{c.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
