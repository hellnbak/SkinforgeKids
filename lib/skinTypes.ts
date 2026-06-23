export type SkinModel = "classic" | "slim";
export type Accessory = "none" | "hood" | "helmet" | "mask" | "goggles" | "crown" | "visor";
export type Logo = "none" | "creeper" | "skull" | "star" | "lightning" | "hockey" | "heart" | "diamond" | "dragon";
export type Theme =
  | "adventurer"
  | "dragon"
  | "knight"
  | "robot"
  | "astronaut"
  | "ninja"
  | "wizard"
  | "hockey_player"
  | "creeper_hoodie"
  | "enderman_suit"
  | "skull_hoodie"
  | "pirate"
  | "racer"
  | "ice_warrior"
  | "lava_warrior"
  | "rainbow_hero";

export type SkinOptions = {
  model: SkinModel;
  theme: Theme;
  skinColor: string;
  hairColor: string;
  shirtColor: string;
  pantsColor: string;
  shoeColor: string;
  eyeColor: string;
  accentColor: string;
  secondaryAccentColor: string;
  accessory: Accessory;
  logo: Logo;
  pattern: "none" | "stripes" | "checker" | "gradient" | "stars" | "armor";
  sleeveStyle: "short" | "long" | "gloves";
  description: string;
};

export type SavedSkin = {
  id: string;
  name: string;
  createdAt: string;
  options: SkinOptions;
  pngDataUrl: string;
};

export const DEFAULT_SKIN: SkinOptions = {
  model: "classic",
  theme: "creeper_hoodie",
  skinColor: "#d6a074",
  hairColor: "#3b2416",
  shirtColor: "#f97316",
  pantsColor: "#1f2937",
  shoeColor: "#111827",
  eyeColor: "#22c55e",
  accentColor: "#22c55e",
  secondaryAccentColor: "#f8fafc",
  accessory: "hood",
  logo: "creeper",
  pattern: "stripes",
  sleeveStyle: "long",
  description: "orange creeper hoodie with green glowing eyes"
};

export const MODEL_LABELS: Record<SkinModel, string> = {
  classic: "Classic / Steve arms",
  slim: "Slim / Alex arms"
};
