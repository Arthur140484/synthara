import CreateCharacterForm from "@/components/CreateCharacterForm";

export const metadata = { title: "New Character — Synthara" };

export default function NovoPersonagemPage() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-[#F0F0FF]">Create Character</h1>
        <p className="text-sm text-[#6B6B80] mt-1">
          Describe your influencer — we&apos;ll generate their face and configure their voice.
        </p>
      </div>
      <CreateCharacterForm />
    </main>
  );
}
