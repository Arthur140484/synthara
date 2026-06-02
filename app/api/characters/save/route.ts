import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { name, prompt, niche, personality, style, images, selected_image_url, voice_id, voice_name, voice_preview_url } = await req.json();
  if (!name || !prompt || !selected_image_url) return NextResponse.json({ error: "Missing required fields" }, { status: 400 });

  const { data, error } = await supabase
    .from("characters")
    .insert({ user_id: user.id, name, prompt, niche: niche ?? "general", personality: personality ?? "", style: style ?? "", images: images ?? [], selected_image_url, voice_id: voice_id ?? null, voice_name: voice_name ?? null, voice_preview_url: voice_preview_url ?? null })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ character: data });
}
