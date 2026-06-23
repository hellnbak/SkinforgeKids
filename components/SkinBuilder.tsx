"use client";

import { useEffect, useRef, useState } from "react";
import BlockyPreview from "@/components/BlockyPreview";
import { suggestedPrompts } from "@/lib/aiSkin";
import { downloadDataUrl, safeFilename } from "@/lib/download";
import { renderSkinToCanvas } from "@/lib/skinRenderer";
import { DEFAULT_SKIN, MODEL_LABELS, SavedSkin, SkinOptions } from "@/lib/skinTypes";

const STORAGE_KEY = "skinforge-kids-gallery-v1";

export default function SkinBuilder() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [prompt, setPrompt] = useState(DEFAULT_SKIN.description);
  const [skin, setSkin] = useState<SkinOptions>(DEFAULT_SKIN);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [gallery, setGallery] = useState<SavedSkin[]>([]);
  const [activeTab, setActiveTab] = useState<"builder" | "tweak" | "gallery" | "import">("builder");

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setGallery(JSON.parse(raw));
    } catch {
      setGallery([]);
    }
  }, []);

  useEffect(() => {
    if (canvasRef.current) renderSkinToCanvas(canvasRef.current, skin, 6);
  }, [skin]);


  async function generate() {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/generate-skin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.reason || "Could not generate skin.");
      setSkin(data.skin);
      setActiveTab("tweak");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not generate skin.");
    } finally {
      setBusy(false);
    }
  }

  function download() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    downloadDataUrl(canvas.toDataURL("image/png"), `${safeFilename(skin.description)}.png`);
  }

  function saveToGallery() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const item: SavedSkin = {
      id: crypto.randomUUID(),
      name: skin.description || skin.theme,
      createdAt: new Date().toISOString(),
      options: skin,
      pngDataUrl: canvas.toDataURL("image/png")
    };
    const next = [item, ...gallery].slice(0, 24);
    setGallery(next);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setActiveTab("gallery");
  }

  function deleteSaved(id: string) {
    const next = gallery.filter((item) => item.id !== id);
    setGallery(next);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  return (
    <div className="grid gap-8 xl:grid-cols-[1fr_420px]">
      <section className="rounded-3xl bg-slate-900/85 p-5 shadow-2xl ring-1 ring-white/10 md:p-6">
        <div className="mb-5 flex flex-wrap gap-2">
          <Tab label="AI Builder" active={activeTab === "builder"} onClick={() => setActiveTab("builder")} />
          <Tab label="Tweak" active={activeTab === "tweak"} onClick={() => setActiveTab("tweak")} />
          <Tab label={`Gallery (${gallery.length})`} active={activeTab === "gallery"} onClick={() => setActiveTab("gallery")} />
          <Tab label="Import Help" active={activeTab === "import"} onClick={() => setActiveTab("import")} />
        </div>

        {activeTab === "builder" && (
          <div>
            <h2 className="text-2xl font-bold">Describe a Minecraft skin</h2>
            <p className="mt-2 text-slate-300">The local AI-style generator converts the idea into a safe Minecraft skin schema, then renders a real 64×64 PNG.</p>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="mt-5 h-32 w-full rounded-2xl border border-slate-700 bg-slate-950 p-4 text-lg outline-none ring-orange-400 focus:ring-2"
              maxLength={240}
              placeholder="Example: blue dragon knight with orange glowing eyes"
            />
            {error && <div className="mt-4 rounded-xl bg-red-950 p-3 text-red-200">{error}</div>}
            <div className="mt-5 flex flex-wrap gap-3">
              <button onClick={generate} disabled={busy} className="rounded-2xl bg-orange-400 px-5 py-3 font-bold text-slate-950 disabled:opacity-60">
                {busy ? "Building..." : "Generate skin"}
              </button>
              <button onClick={() => setPrompt(suggestedPrompts[Math.floor(Math.random() * suggestedPrompts.length)])} className="rounded-2xl bg-slate-800 px-5 py-3 font-bold text-white ring-1 ring-white/10">
                Surprise idea
              </button>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {suggestedPrompts.map((idea) => (
                <button key={idea} onClick={() => setPrompt(idea)} className="rounded-2xl bg-slate-950 p-3 text-left text-sm text-slate-300 ring-1 ring-white/10 hover:bg-slate-800">
                  {idea}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === "tweak" && (
          <div>
            <h2 className="text-2xl font-bold">Tweak the generated skin</h2>
            <p className="mt-2 text-slate-300">Fine-tune the schema without repainting pixels manually.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Control label="Skin" value={skin.skinColor} onChange={(v) => setSkin({ ...skin, skinColor: v })} />
              <Control label="Hair" value={skin.hairColor} onChange={(v) => setSkin({ ...skin, hairColor: v })} />
              <Control label="Shirt" value={skin.shirtColor} onChange={(v) => setSkin({ ...skin, shirtColor: v })} />
              <Control label="Accent" value={skin.accentColor} onChange={(v) => setSkin({ ...skin, accentColor: v })} />
              <Control label="Pants" value={skin.pantsColor} onChange={(v) => setSkin({ ...skin, pantsColor: v })} />
              <Control label="Eyes" value={skin.eyeColor} onChange={(v) => setSkin({ ...skin, eyeColor: v })} />
              <Control label="Shoes" value={skin.shoeColor} onChange={(v) => setSkin({ ...skin, shoeColor: v })} />
              <Control label="Second accent" value={skin.secondaryAccentColor} onChange={(v) => setSkin({ ...skin, secondaryAccentColor: v })} />
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <Select label="Model" value={skin.model} onChange={(v) => setSkin({ ...skin, model: v as SkinOptions["model"] })} options={["classic", "slim"]} />
              <Select label="Accessory" value={skin.accessory} onChange={(v) => setSkin({ ...skin, accessory: v as SkinOptions["accessory"] })} options={["none", "hood", "helmet", "mask", "goggles", "crown", "visor"]} />
              <Select label="Logo" value={skin.logo} onChange={(v) => setSkin({ ...skin, logo: v as SkinOptions["logo"] })} options={["none", "creeper", "skull", "star", "lightning", "hockey", "heart", "diamond", "dragon"]} />
              <Select label="Pattern" value={skin.pattern} onChange={(v) => setSkin({ ...skin, pattern: v as SkinOptions["pattern"] })} options={["none", "stripes", "checker", "gradient", "stars", "armor"]} />
            </div>
          </div>
        )}

        {activeTab === "gallery" && (
          <div>
            <h2 className="text-2xl font-bold">Local family gallery</h2>
            <p className="mt-2 text-slate-300">Saved only in this browser using localStorage. No accounts, no uploads, no public sharing.</p>
            {gallery.length === 0 ? (
              <div className="mt-6 rounded-2xl bg-slate-950 p-6 text-slate-300 ring-1 ring-white/10">No saved skins yet. Generate one, then click Save.</div>
            ) : (
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {gallery.map((item) => (
                  <div key={item.id} className="rounded-2xl bg-slate-950 p-4 ring-1 ring-white/10">
                    <img src={item.pngDataUrl} alt="Saved Minecraft skin" className="pixelated aspect-square w-full rounded-xl bg-white p-2" />
                    <div className="mt-3 line-clamp-2 text-sm font-semibold text-white">{item.name}</div>
                    <div className="text-xs text-slate-400">{new Date(item.createdAt).toLocaleString()}</div>
                    <div className="mt-3 flex gap-2">
                      <button onClick={() => setSkin(item.options)} className="rounded-xl bg-slate-800 px-3 py-2 text-sm font-bold">Load</button>
                      <button onClick={() => downloadDataUrl(item.pngDataUrl, `${safeFilename(item.name)}.png`)} className="rounded-xl bg-emerald-400 px-3 py-2 text-sm font-bold text-slate-950">Download</button>
                      <button onClick={() => deleteSaved(item.id)} className="rounded-xl bg-red-950 px-3 py-2 text-sm font-bold text-red-100">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "import" && (
          <div>
            <h2 className="text-2xl font-bold">Import into Minecraft</h2>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <HelpCard title="Java Edition" steps={["Open Minecraft Launcher", "Choose Minecraft: Java Edition", "Open Skins", "Click New Skin", "Upload the downloaded PNG", "Choose Classic or Slim, then Save & Use"]} />
              <HelpCard title="Bedrock PC/mobile" steps={["Open Minecraft", "Open Dressing Room", "Choose Classic Skins", "Open Owned Skins", "Choose Import", "Pick the downloaded PNG"]} />
            </div>
            <div className="mt-5 rounded-2xl bg-amber-950/40 p-4 text-amber-100 ring-1 ring-amber-400/20">
              Console Bedrock skin importing can be limited. PC/mobile Bedrock and Java are the most reliable targets for custom PNG skins.
            </div>
          </div>
        )}
      </section>

      <aside className="space-y-5">
        <BlockyPreview skin={skin} />
        <section className="rounded-3xl bg-slate-900/85 p-5 shadow-2xl ring-1 ring-white/10">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold">64×64 PNG atlas</h2>
              <p className="text-sm text-slate-300">Minecraft-compatible export</p>
            </div>
            <span className="rounded-full bg-slate-950 px-3 py-1 text-xs text-slate-300 ring-1 ring-white/10">{MODEL_LABELS[skin.model]}</span>
          </div>
          <div className="mt-4 rounded-2xl bg-white p-3">
            <canvas ref={canvasRef} width={384} height={384} className="pixelated aspect-square w-full" />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={download} className="rounded-2xl bg-emerald-400 px-4 py-3 font-bold text-slate-950">Download PNG</button>
            <button onClick={saveToGallery} className="rounded-2xl bg-orange-400 px-4 py-3 font-bold text-slate-950">Save</button>
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-300">
            <Meta label="Theme" value={skin.theme} />
            <Meta label="Logo" value={skin.logo} />
            <Meta label="Pattern" value={skin.pattern} />
            <Meta label="Accessory" value={skin.accessory} />
          </dl>
        </section>
      </aside>
    </div>
  );
}

function Tab({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return <button onClick={onClick} className={`rounded-2xl px-4 py-2 text-sm font-bold ${active ? "bg-orange-400 text-slate-950" : "bg-slate-950 text-slate-300 ring-1 ring-white/10"}`}>{label}</button>;
}

function Control({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return <label className="rounded-2xl bg-slate-950 p-4 ring-1 ring-white/10"><span className="block text-sm text-slate-300">{label}</span><input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="mt-2 h-12 w-24 cursor-pointer rounded" /></label>;
}

function Select({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  return <label className="rounded-2xl bg-slate-950 p-4 ring-1 ring-white/10"><span className="block text-sm text-slate-300">{label}</span><select value={value} onChange={(e) => onChange(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 p-3 text-white">{options.map((option) => <option key={option} value={option}>{option}</option>)}</select></label>;
}

function HelpCard({ title, steps }: { title: string; steps: string[] }) {
  return <div className="rounded-2xl bg-slate-950 p-5 ring-1 ring-white/10"><h3 className="font-bold text-orange-300">{title}</h3><ol className="mt-3 list-decimal space-y-2 pl-5 text-slate-300">{steps.map((step) => <li key={step}>{step}</li>)}</ol></div>;
}

function Meta({ label, value }: { label: string; value: string }) {
  return <div className="rounded-xl bg-slate-950 p-3 ring-1 ring-white/10"><dt className="text-xs uppercase tracking-wide text-slate-500">{label}</dt><dd className="font-semibold text-white">{value}</dd></div>;
}
