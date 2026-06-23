const blockedTerms = [
  "nude", "naked", "sexy", "blood", "gore", "terrorist", "nazi", "racist",
  "hate", "slur", "gun", "rifle", "pistol", "weapon", "kill", "murder",
  "real person", "celebrity", "politician", "address", "phone number", "email address",
  "password", "credit card", "ssn", "drugs", "alcohol", "vape", "cigarette"
];

const gentleAlternatives = [
  "dragon knight", "robot astronaut", "rainbow hero", "hockey player", "wizard", "creeper hoodie", "ice warrior"
];

export function normalizePrompt(prompt: string): string {
  return prompt.trim().replace(/\s+/g, " ");
}

export function validateKidPrompt(prompt: string): { ok: true; normalized: string } | { ok: false; reason: string } {
  const normalized = normalizePrompt(prompt);
  if (!normalized) return { ok: false, reason: "Describe a fun Minecraft skin first." };
  if (normalized.length > 240) return { ok: false, reason: "Please keep the skin idea shorter than 240 characters." };

  const lower = normalized.toLowerCase();
  const hit = blockedTerms.find((term) => lower.includes(term));
  if (hit) {
    return {
      ok: false,
      reason: `Let's keep it kid-friendly. Try ${gentleAlternatives.slice(0, 4).join(", ")}, or ${gentleAlternatives[4]}.`
    };
  }

  return { ok: true, normalized };
}
