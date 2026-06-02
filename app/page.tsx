import Link from "next/link";
import { Sparkles, Mic, Video, Image, ArrowRight, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A0A0F] text-[#F0F0FF]">
      {/* Header */}
      <header className="border-b border-[#1E1E2A] px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#8B5CF6] rounded-lg flex items-center justify-center">
              <Sparkles size={14} className="text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">Synthara</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm text-[#6B6B80] hover:text-[#F0F0FF] transition-colors">
              Sign in
            </Link>
            <Link href="/signup" className="text-sm bg-[#8B5CF6] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#7C3AED] transition-colors">
              Get started free
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 text-[#A78BFA] text-xs font-semibold px-3 py-1.5 rounded-full mb-8">
          <Zap size={12} /> AI-powered character generation
        </div>
        <h1 className="text-5xl sm:text-6xl font-black leading-tight mb-6">
          Create AI Influencers<br />
          <span className="text-[#8B5CF6]">in minutes.</span>
        </h1>
        <p className="text-[#6B6B80] text-lg max-w-xl mx-auto mb-10">
          Generate consistent characters with unique faces, personalities, and cloned voices.
          Produce reels, posts, and presentations at scale.
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link href="/signup" className="flex items-center gap-2 bg-[#8B5CF6] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#7C3AED] transition-colors text-sm">
            Create your character <ArrowRight size={16} />
          </Link>
          <Link href="/login" className="flex items-center gap-2 border border-[#1E1E2A] text-[#6B6B80] px-6 py-3 rounded-xl font-semibold hover:border-[#8B5CF6] hover:text-[#F0F0FF] transition-colors text-sm">
            Sign in
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          { icon: Image, title: "Consistent Characters", desc: "Same face across all content — reels, posts, stories, presentations." },
          { icon: Mic, title: "Voice Cloning", desc: "Upload 1 minute of audio and clone any voice for your character." },
          { icon: Video, title: "Content at Scale", desc: "Script → audio → video with lip-sync. One character, infinite content." },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="bg-[#13131A] border border-[#1E1E2A] rounded-2xl p-6">
            <div className="w-10 h-10 bg-[#8B5CF6]/15 rounded-xl flex items-center justify-center mb-4">
              <Icon size={20} className="text-[#A78BFA]" />
            </div>
            <h3 className="font-bold text-[#F0F0FF] mb-2">{title}</h3>
            <p className="text-sm text-[#6B6B80] leading-relaxed">{desc}</p>
          </div>
        ))}
      </section>

      <footer className="border-t border-[#1E1E2A] px-6 py-6 text-center">
        <p className="text-xs text-[#6B6B80]">© 2026 Synthara. All rights reserved.</p>
      </footer>
    </div>
  );
}
