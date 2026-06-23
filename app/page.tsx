import SkinBuilder from "@/components/SkinBuilder";

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#1f2937,#020617_45%)] p-4 text-white md:p-6">
      <div className="mx-auto max-w-7xl py-6 md:py-10">
        <header className="mb-8 rounded-3xl bg-slate-900/50 p-6 ring-1 ring-white/10">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-orange-300">SkinForge Kids</p>
          <div className="mt-3 grid gap-5 lg:grid-cols-[1fr_340px] lg:items-end">
            <div>
              <h1 className="text-4xl font-black tracking-tight md:text-6xl">AI Minecraft Skin Builder</h1>
              <p className="mt-4 max-w-3xl text-lg text-slate-300">
                A kid-safe, open-source webapp for generating Minecraft-compatible 64×64 PNG skins from simple prompts, then tweaking, saving, and importing them.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-950 p-4 text-sm text-slate-300 ring-1 ring-white/10">
              <div className="font-bold text-white">Safety-first design</div>
              <p className="mt-1">No accounts, no public gallery, no uploads, and no unconstrained image generation in the default build.</p>
            </div>
          </div>
        </header>

        <SkinBuilder />

        <section className="mt-8 grid gap-5 md:grid-cols-3">
          <Info title="Real skin export" text="The app renders an actual 64×64 Minecraft PNG atlas instead of a generic picture." />
          <Info title="Local by default" text="Prompt handling runs through a local, deterministic parser. Optional model integrations can be added later." />
          <Info title="GitHub ready" text="Includes license, README, contributing guide, security policy, and CI workflow." />
        </section>
      </div>
    </main>
  );
}

function Info({ title, text }: { title: string; text: string }) {
  return <div className="rounded-3xl bg-slate-900/70 p-5 ring-1 ring-white/10"><h2 className="text-xl font-bold text-orange-300">{title}</h2><p className="mt-2 text-slate-300">{text}</p></div>;
}
