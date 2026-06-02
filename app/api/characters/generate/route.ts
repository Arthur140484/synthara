import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { fal } from "@fal-ai/client";
export const maxDuration = 120;

const POSES = [
  "standing confidently, looking at camera, professional portrait photo, clean background",
  "natural smile, casual lifestyle pose, soft natural lighting",
  "side profile, cinematic shot, dramatic lighting",
  "close up portrait, warm expression, bokeh background, studio lighting",
];

export async function POST(req: NextRequest) {
  fal.config({ credentials: process.env.FAL_API_KEY! });
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { name, prompt, niche, personality, style } = await req.json();
  if (!name || !prompt) return NextResponse.json({ error: "name and prompt are required" }, { status: 400 });

  const styleMap: Record<string, string> = {
    "Photorealistic": "photorealistic, professional photography, 8k resolution",
    "Cartoon/Anime": "anime style, vibrant colors, cel shading",
    "Semi-realistic": "semi-realistic digital art, painterly style",
    "Cinematic": "cinematic photography, movie still, dramatic lighting",
    "Minimalist": "clean minimalist style, soft colors, simple background",
  };
  const stylePrompt = styleMap[style] ?? "photorealistic, high quality";
  const base = `${prompt}, ${niche} influencer, ${personality} personality, ${stylePrompt}`;

  try {
    const results = await Promise.all(
      POSES.map((pose) =>
        fal.run("fal-ai/flux/dev", {
          input: {
            prompt: `${base}, ${pose}`,
            image_size: "portrait_4_3",
            num_inference_steps: 28,
            guidance_scale: 3.5,
            num_images: 1,
            enable_safety_checker: true,
          },
        })
      )
    );

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const images = (results as any[])
      .map((r, i: number) => ({ url: r.images?.[0]?.url ?? "", pose: POSES[i] }))
      .filter((img: { url: string }) => img.url);

    return NextResponse.json({ images });
  } catch (err: unknown) {
    console.error("fal.ai error:", err);
    const msg = err instanceof Error ? err.message : "Generation failed";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
