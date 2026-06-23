import { SkinOptions } from "@/lib/skinTypes";

export default function BlockyPreview({ skin }: { skin: SkinOptions }) {
  const armWidth = skin.model === "slim" ? "w-7" : "w-8";
  return (
    <div className="flex min-h-[360px] items-center justify-center rounded-3xl bg-gradient-to-b from-sky-950 to-slate-950 p-6">
      <div className="relative flex flex-col items-center drop-shadow-2xl" aria-label="Blocky Minecraft-style preview">
        <div className="relative h-24 w-24 rounded-sm border-4 border-black/20" style={{ background: skin.skinColor }}>
          <div className="absolute left-0 top-0 h-7 w-full" style={{ background: skin.accessory === "none" ? skin.hairColor : skin.shirtColor }} />
          {skin.accessory !== "none" && <div className="absolute left-0 top-0 h-2 w-full" style={{ background: skin.accentColor }} />}
          <div className="absolute left-7 top-12 h-3 w-3" style={{ background: skin.eyeColor }} />
          <div className="absolute right-7 top-12 h-3 w-3" style={{ background: skin.eyeColor }} />
          <div className="absolute bottom-4 left-1/2 h-1 w-8 -translate-x-1/2 bg-black/40" />
        </div>
        <div className="relative flex items-start justify-center">
          <div className={`${armWidth} h-32 border-4 border-black/20`} style={{ background: skin.shirtColor }} />
          <div className="relative h-36 w-28 border-4 border-black/20" style={{ background: skin.shirtColor }}>
            <div className="h-5 w-full" style={{ background: skin.accentColor }} />
            <div className="absolute left-1/2 top-12 h-10 w-10 -translate-x-1/2 rounded-sm bg-black/20" />
            <div className="absolute left-1/2 top-14 h-6 w-6 -translate-x-1/2" style={{ background: skin.secondaryAccentColor }} />
          </div>
          <div className={`${armWidth} h-32 border-4 border-black/20`} style={{ background: skin.shirtColor }} />
        </div>
        <div className="flex">
          <div className="h-32 w-12 border-4 border-black/20" style={{ background: skin.pantsColor }}>
            <div className="mt-24 h-8" style={{ background: skin.shoeColor }} />
          </div>
          <div className="h-32 w-12 border-4 border-black/20" style={{ background: skin.pantsColor }}>
            <div className="mt-24 h-8" style={{ background: skin.shoeColor }} />
          </div>
        </div>
      </div>
    </div>
  );
}
