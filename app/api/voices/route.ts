import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { ElevenLabsClient } from "elevenlabs";

export async function GET() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const client = new ElevenLabsClient({ apiKey: process.env.ELEVENLABS_API_KEY! });
    const response = await client.voices.getAll();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const voices = (response.voices ?? []).map((v: any) => ({
      voice_id: v.voice_id ?? "",
      name: v.name ?? "Unknown",
      category: v.category ?? "",
      preview_url: v.preview_url ?? "",
      labels: v.labels ?? {},
    }));
    return NextResponse.json({ voices });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to load voices";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
