import { DEFAULT_SKIN, Logo, SkinOptions, Theme } from "./skinTypes";
import { validateKidPrompt } from "./safety";

const colorMap: Record<string, string> = {
  red: "#ef4444", orange: "#f97316", yellow: "#eab308", green: "#22c55e",
  blue: "#2563eb", purple: "#7c3aed", pink: "#ec4899", black: "#111827",
  white: "#f8fafc", gray: "#6b7280", grey: "#6b7280", brown: "#7c2d12",
  gold: "#f59e0b", silver: "#94a3b8", cyan: "#06b6d4", teal: "#14b8a6",
  lime: "#84cc16", ice: "#67e8f9", lava: "#dc2626", rainbow: "#ec4899"
};

const skinTones = ["#f1c27d", "#e0ac69", "#c68642", "#8d5524", "#ffdbac", "#d6a074"];
const hairColors = ["#3b2416", "#111827", "#7c2d12", "#f59e0b", "#6b7280", "#f8fafc"];

const themePatches: Record<string, Partial<SkinOptions>> = {
  dragon: { theme: "dragon", accessory: "helmet", logo: "dragon", pattern: "armor", shirtColor: "#166534", pantsColor: "#052e16", accentColor: "#f97316" },
  knight: { theme: "knight", accessory: "helmet", logo: "star", pattern: "armor", shirtColor: "#64748b", pantsColor: "#334155", accentColor: "#f59e0b" },
  robot: { theme: "robot", accessory: "visor", logo: "lightning", pattern: "checker", skinColor: "#94a3b8", hairColor: "#475569", shirtColor: "#64748b", pantsColor: "#334155", accentColor: "#06b6d4" },
  astronaut: { theme: "astronaut", accessory: "helmet", logo: "star", pattern: "stripes", shirtColor: "#f8fafc", pantsColor: "#cbd5e1", shoeColor: "#64748b", accentColor: "#2563eb" },
  ninja: { theme: "ninja", accessory: "mask", logo: "lightning", pattern: "none", shirtColor: "#111827", pantsColor: "#030712", shoeColor: "#020617", accentColor: "#ef4444" },
  wizard: { theme: "wizard", accessory: "hood", logo: "star", pattern: "stars", shirtColor: "#7c3aed", pantsColor: "#312e81", accentColor: "#f59e0b" },
  hockey: { theme: "hockey_player", accessory: "helmet", logo: "hockey", pattern: "stripes", shirtColor: "#f97316", pantsColor: "#111827", accentColor: "#f8fafc" },
  goalie: { theme: "hockey_player", accessory: "helmet", logo: "hockey", pattern: "stripes", shirtColor: "#f97316", pantsColor: "#111827", accentColor: "#f8fafc" },
  creeper: { theme: "creeper_hoodie", accessory: "hood", logo: "creeper", pattern: "checker", shirtColor: "#22c55e", pantsColor: "#111827", accentColor: "#16a34a" },
  enderman: { theme: "enderman_suit", accessory: "hood", logo: "none", pattern: "none", skinColor: "#111827", hairColor: "#020617", shirtColor: "#111827", pantsColor: "#020617", eyeColor: "#a855f7", accentColor: "#a855f7" },
  skull: { theme: "skull_hoodie", accessory: "hood", logo: "skull", pattern: "stripes", shirtColor: "#111827", pantsColor: "#020617", accentColor: "#f97316" },
  pirate: { theme: "pirate", accessory: "mask", logo: "skull", pattern: "stripes", shirtColor: "#991b1b", pantsColor: "#111827", accentColor: "#f8fafc" },
  racer: { theme: "racer", accessory: "helmet", logo: "lightning", pattern: "checker", shirtColor: "#ef4444", pantsColor: "#111827", accentColor: "#f8fafc" },
  ice: { theme: "ice_warrior", accessory: "helmet", logo: "diamond", pattern: "armor", shirtColor: "#67e8f9", pantsColor: "#0891b2", accentColor: "#f8fafc" },
  lava: { theme: "lava_warrior", accessory: "helmet", logo: "lightning", pattern: "gradient", shirtColor: "#dc2626", pantsColor: "#111827", accentColor: "#f97316" },
  rainbow: { theme: "rainbow_hero", accessory: "crown", logo: "heart", pattern: "gradient", shirtColor: "#ec4899", pantsColor: "#2563eb", accentColor: "#eab308", secondaryAccentColor: "#22c55e" }
};

const logoKeywords: Record<string, Logo> = {
  creeper: "creeper", skull: "skull", skeleton: "skull", star: "star", lightning: "lightning",
  bolt: "lightning", hockey: "hockey", heart: "heart", diamond: "diamond", dragon: "dragon"
};

function deterministicIndex(input: string, length: number): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  return hash % length;
}

function mentionedColors(prompt: string): string[] {
  return Object.entries(colorMap)
    .filter(([name]) => prompt.includes(name))
    .map(([, hex]) => hex);
}

export function generateSkinOptions(prompt: string): { ok: true; skin: SkinOptions; safety: "local" } | { ok: false; reason: string } {
  const safety = validateKidPrompt(prompt);
  if (!safety.ok) return safety;

  const p = safety.normalized.toLowerCase();
  let skin: SkinOptions = {
    ...DEFAULT_SKIN,
    description: safety.normalized,
    skinColor: skinTones[deterministicIndex(p + "skin", skinTones.length)],
    hairColor: hairColors[deterministicIndex(p + "hair", hairColors.length)]
  };

  for (const [keyword, patch] of Object.entries(themePatches)) {
    if (p.includes(keyword)) skin = { ...skin, ...patch } as SkinOptions;
  }

  const colors = mentionedColors(p);
  if (colors[0]) skin.shirtColor = colors[0];
  if (colors[1]) skin.accentColor = colors[1];
  if (colors[2]) skin.pantsColor = colors[2];

  for (const [keyword, logo] of Object.entries(logoKeywords)) {
    if (p.includes(keyword)) skin.logo = logo;
  }

  if (p.includes("glow") || p.includes("glowing")) skin.eyeColor = skin.accentColor;
  if (p.includes("orange eyes")) skin.eyeColor = "#f97316";
  if (p.includes("green eyes")) skin.eyeColor = "#22c55e";
  if (p.includes("blue eyes")) skin.eyeColor = "#2563eb";
  if (p.includes("purple eyes")) skin.eyeColor = "#a855f7";
  if (p.includes("red eyes")) skin.eyeColor = "#ef4444";
  if (p.includes("hoodie") || p.includes("hood")) skin.accessory = "hood";
  if (p.includes("helmet")) skin.accessory = "helmet";
  if (p.includes("mask")) skin.accessory = "mask";
  if (p.includes("goggles")) skin.accessory = "goggles";
  if (p.includes("crown")) skin.accessory = "crown";
  if (p.includes("armor")) skin.pattern = "armor";
  if (p.includes("stripe")) skin.pattern = "stripes";
  if (p.includes("check")) skin.pattern = "checker";
  if (p.includes("starry") || p.includes("stars")) skin.pattern = "stars";
  if (p.includes("gloves")) skin.sleeveStyle = "gloves";
  if (p.includes("short sleeve")) skin.sleeveStyle = "short";
  if (p.includes("slim") || p.includes("alex")) skin.model = "slim";
  if (p.includes("classic") || p.includes("steve")) skin.model = "classic";

  return { ok: true, skin, safety: "local" };
}

export const suggestedPrompts = [
  "orange skull hoodie with green glowing eyes",
  "blue dragon knight with gold armor",
  "robot astronaut with a cyan lightning logo",
  "Las Vegas hockey player with orange stripes",
  "purple wizard with stars and glowing eyes",
  "ice warrior with diamond logo and white helmet",
  "rainbow hero with crown and heart logo",
  "black enderman suit with purple glowing eyes"
];
