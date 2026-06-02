"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, Mic, Check, Loader2, Play, ChevronRight, ArrowLeft } from "lucide-react";

const NICHES = ["Fitness", "Finance", "Fashion", "Beauty", "Tech", "Food", "Travel", "Motivation", "Education", "Business"];
const PERSONALITIES = ["Energetic & motivating", "Calm & trustworthy", "Fun & laid-back", "Sophisticated & elegant", "Direct & objective", "Charismatic & inspiring"];
const STYLES = ["Photorealistic", "Cartoon/Anime", "Semi-realistic", "Cinematic", "Minimalist"];

type Step = "info" | "generate" | "voice";
interface GeneratedImage { url: string; pose: string; }
interface Voice { voice_id: string; name: string; category: string; preview_url: string; labels: Record<string, string>; }

export default function CreateCharacterForm() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("info");

  const [name, setName] = useState("");
  const [prompt, setPrompt] = useState("");
  const [niche, setNiche] = useState("");
  const [personality, setPersonality] = useState("");
  const [style, setStyle] = useState("Photorealistic");

  const [generating, setGenerating] = useState(false);
  const [images, setImages] = useState<GeneratedImage[]>([]);
  const [selectedImage, setSelectedImage] = useState("");
  const [genError, setGenError] = useState("");

  const [voices, setVoices] = useState<Voice[]>([]);
  const [loadingVoices, setLoadingVoices] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState<Voice | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleGenerate() {
    setGenerating(true);
    setGenError("");
    try {
      const res = await fetch("/api/characters/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, prompt, niche, personality, style }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Unknown error");
      setImages(data.images);
      setStep("generate");
    } catch (err: unknown) {
      setGenError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setGenerating(false);
    }
  }

  async function handleLoadVoices() {
    setStep("voice");
    if (voices.length > 0) return;
    setLoadingVoices(true);
    try {
      const res = await fetch("/api/voices");
      const data = await res.json();
      setVoices(data.voices ?? []);
    } finally {
      setLoadingVoices(false);
    }
  }

  function playPreview(voice: Voice) {
    if (!voice.preview_url) return;
    setPlayingId(voice.voice_id);
    const audio = new Audio(voice.preview_url);
    audio.play();
    audio.onended = () => setPlayingId(null);
  }

  async function handleSave() {
    setSaving(true);
    try {
      const res = await fetch("/api/characters/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, prompt, niche, personality, style, images, selected_image_url: selectedImage, voice_id: selectedVoice?.voice_id, voice_name: selectedVoice?.name, voice_preview_url: selectedVoice?.preview_url }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      router.push("/dashboard/personagens");
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  const steps = [
    { id: "info", label: "Info" },
    { id: "generate", label: "Visual" },
    { id: "voice", label: "Voice" },
  ] as const;

  return (
    <div className="space-y-6">
      {/* Steps */}
      <div className="flex items-center gap-3">
        {steps.map((s, i) => {
          const stepOrder = ["info", "generate", "voice"];
          const current = stepOrder.indexOf(step);
          const thisIdx = stepOrder.indexOf(s.id);
          const isActive = step === s.id;
          const isDone = current > thisIdx;
          return (
            <div key={s.id} className="flex items-center gap-3">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                isActive ? "bg-[#8B5CF6] text-white" : isDone ? "bg-[#8B5CF6]/30 text-[#A78BFA]" : "bg-[#1E1E2A] text-[#6B6B80]"
              }`}>
                {isDone ? <Check size={12} /> : i + 1}
              </div>
              <span className={`text-xs font-semibold ${isActive ? "text-[#F0F0FF]" : "text-[#6B6B80]"}`}>{s.label}</span>
              {i < 2 && <div className={`h-px w-6 ${isDone ? "bg-[#8B5CF6]/40" : "bg-[#1E1E2A]"}`} />}
            </div>
          );
        })}
      </div>

      {/* STEP 1 */}
      {(step === "info" || step === "generate") && (
        <div className="bg-[#13131A] rounded-2xl border border-[#1E1E2A] p-6 space-y-5">
          <h2 className="font-bold text-[#F0F0FF]">Character Details</h2>

          <Field label="Name">
            <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Luna Silva"
              className="input-dark" />
          </Field>

          <Field label="Visual Description">
            <textarea value={prompt} onChange={e => setPrompt(e.target.value)} rows={3} placeholder="e.g. Brazilian woman, 28 years old, curly dark hair, warm brown eyes, confident smile"
              className="input-dark resize-none" />
          </Field>

          <Field label="Niche">
            <div className="flex flex-wrap gap-2 mt-1">
              {NICHES.map(n => (
                <Chip key={n} label={n} active={niche === n} onClick={() => setNiche(n)} color="purple" />
              ))}
            </div>
          </Field>

          <Field label="Personality">
            <div className="flex flex-wrap gap-2 mt-1">
              {PERSONALITIES.map(p => (
                <Chip key={p} label={p} active={personality === p} onClick={() => setPersonality(p)} color="dark" />
              ))}
            </div>
          </Field>

          <Field label="Image Style">
            <div className="flex flex-wrap gap-2 mt-1">
              {STYLES.map(s => (
                <Chip key={s} label={s} active={style === s} onClick={() => setStyle(s)} color="dark" />
              ))}
            </div>
          </Field>

          {genError && <p className="text-xs text-red-400 bg-red-400/10 px-3 py-2 rounded-lg">{genError}</p>}

          {step === "info" && (
            <button onClick={handleGenerate} disabled={generating || !name || !prompt || !niche || !personality}
              className="w-full flex items-center justify-center gap-2 bg-[#8B5CF6] text-white font-bold py-3 rounded-xl hover:bg-[#7C3AED] transition-colors disabled:opacity-40">
              {generating ? <><Loader2 size={16} className="animate-spin" /> Generating (~30s)…</> : <><Sparkles size={16} /> Generate Character</>}
            </button>
          )}
        </div>
      )}

      {/* STEP 2 */}
      {step === "generate" && images.length > 0 && (
        <div className="bg-[#13131A] rounded-2xl border border-[#1E1E2A] p-6 space-y-4">
          <h2 className="font-bold text-[#F0F0FF]">Choose Your Visual</h2>
          <p className="text-xs text-[#6B6B80]">Select the image that best represents your character.</p>
          <div className="grid grid-cols-2 gap-3">
            {images.map((img, i) => (
              <button key={i} type="button" onClick={() => setSelectedImage(img.url)}
                className={`relative aspect-[3/4] rounded-xl overflow-hidden border-2 transition-all ${selectedImage === img.url ? "border-[#8B5CF6] shadow-xl shadow-[#8B5CF6]/20 scale-[1.02]" : "border-transparent hover:border-[#1E1E2A]"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.url} alt={`Option ${i + 1}`} className="w-full h-full object-cover" />
                {selectedImage === img.url && (
                  <div className="absolute top-2 right-2 bg-[#8B5CF6] rounded-full p-1">
                    <Check size={12} className="text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={handleGenerate} disabled={generating}
              className="flex items-center gap-2 px-4 py-2.5 border border-[#1E1E2A] rounded-xl text-sm font-semibold text-[#6B6B80] hover:border-[#8B5CF6] hover:text-[#F0F0FF] transition-all disabled:opacity-40">
              {generating ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />} Regenerate
            </button>
            <button onClick={handleLoadVoices} disabled={!selectedImage}
              className="flex-1 flex items-center justify-center gap-2 bg-[#8B5CF6] text-white font-bold py-2.5 rounded-xl hover:bg-[#7C3AED] transition-colors disabled:opacity-40">
              Configure Voice <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3 */}
      {step === "voice" && (
        <div className="bg-[#13131A] rounded-2xl border border-[#1E1E2A] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-[#F0F0FF]">Choose a Voice</h2>
            <span className="text-xs text-[#6B6B80]">Optional — skip to save</span>
          </div>
          {loadingVoices ? (
            <div className="flex items-center gap-2 text-sm text-[#6B6B80] py-4">
              <Loader2 size={16} className="animate-spin" /> Loading voices…
            </div>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {voices.map((v) => (
                <div key={v.voice_id} onClick={() => setSelectedVoice(selectedVoice?.voice_id === v.voice_id ? null : v)}
                  className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${selectedVoice?.voice_id === v.voice_id ? "border-[#8B5CF6] bg-[#8B5CF6]/5" : "border-[#1E1E2A] hover:border-[#8B5CF6]/40"}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${selectedVoice?.voice_id === v.voice_id ? "bg-[#8B5CF6]" : "bg-[#1E1E2A]"}`}>
                    <Mic size={14} className={selectedVoice?.voice_id === v.voice_id ? "text-white" : "text-[#6B6B80]"} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#F0F0FF]">{v.name}</p>
                    <p className="text-xs text-[#6B6B80] capitalize">{v.labels?.gender ?? v.category}</p>
                  </div>
                  {v.preview_url && (
                    <button type="button" onClick={e => { e.stopPropagation(); playPreview(v); }}
                      className="w-7 h-7 rounded-full bg-[#1E1E2A] hover:bg-[#8B5CF6]/20 flex items-center justify-center transition-colors">
                      {playingId === v.voice_id ? <Loader2 size={12} className="animate-spin text-[#A78BFA]" /> : <Play size={12} className="text-[#A78BFA] ml-0.5" />}
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
          <div className="flex gap-3 pt-2">
            <button onClick={() => setStep("generate")}
              className="flex items-center gap-1.5 px-4 py-2.5 border border-[#1E1E2A] rounded-xl text-sm font-semibold text-[#6B6B80] hover:border-[#8B5CF6] hover:text-[#F0F0FF] transition-all">
              <ArrowLeft size={14} /> Back
            </button>
            <button onClick={handleSave} disabled={saving}
              className="flex-1 flex items-center justify-center gap-2 bg-[#8B5CF6] text-white font-bold py-2.5 rounded-xl hover:bg-[#7C3AED] transition-colors disabled:opacity-40">
              {saving ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
              {saving ? "Saving…" : "Save Character"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-xs font-semibold text-[#6B6B80] uppercase tracking-wide">{label}</label>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

function Chip({ label, active, onClick, color }: { label: string; active: boolean; onClick: () => void; color: "purple" | "dark" }) {
  return (
    <button type="button" onClick={onClick}
      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
        active
          ? color === "purple" ? "bg-[#8B5CF6] text-white" : "bg-[#F0F0FF] text-[#0A0A0F]"
          : "bg-[#1E1E2A] text-[#6B6B80] hover:bg-[#252530] hover:text-[#F0F0FF]"
      }`}>
      {label}
    </button>
  );
}
