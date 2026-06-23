import { SkinOptions } from "./skinTypes";

type Ctx = CanvasRenderingContext2D;
type Rect = { x: number; y: number; w: number; h: number };

function fill(ctx: Ctx, rect: Rect, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
}

function px(ctx: Ctx, x: number, y: number, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, 1, 1);
}

function outline(ctx: Ctx, rect: Rect, color = "rgba(0,0,0,0.24)") {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.strokeRect(rect.x + 0.5, rect.y + 0.5, rect.w - 1, rect.h - 1);
}

function shade(hex: string, amount: number) {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, Math.min(255, (n >> 16) + amount));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amount));
  const b = Math.max(0, Math.min(255, (n & 255) + amount));
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

function pattern(ctx: Ctx, rect: Rect, skin: SkinOptions, base: string) {
  fill(ctx, rect, base);
  if (skin.pattern === "stripes") {
    for (let y = rect.y + 1; y < rect.y + rect.h; y += 4) fill(ctx, { x: rect.x, y, w: rect.w, h: 1 }, skin.accentColor);
  }
  if (skin.pattern === "checker") {
    for (let y = rect.y; y < rect.y + rect.h; y += 2) {
      for (let x = rect.x; x < rect.x + rect.w; x += 2) {
        if (((x + y) / 2) % 2 === 0) fill(ctx, { x, y, w: 1, h: 1 }, shade(base, 24));
      }
    }
  }
  if (skin.pattern === "gradient") {
    for (let y = rect.y; y < rect.y + rect.h; y++) {
      fill(ctx, { x: rect.x, y, w: rect.w, h: 1 }, y < rect.y + rect.h / 2 ? skin.accentColor : base);
    }
  }
  if (skin.pattern === "stars") {
    for (const [x, y] of [[rect.x + 1, rect.y + 2], [rect.x + 5, rect.y + 5], [rect.x + 3, rect.y + 9]]) px(ctx, x, y, skin.secondaryAccentColor);
  }
  if (skin.pattern === "armor") {
    fill(ctx, { x: rect.x, y: rect.y, w: rect.w, h: 2 }, shade(base, 48));
    fill(ctx, { x: rect.x + 1, y: rect.y + 4, w: rect.w - 2, h: 1 }, shade(base, 32));
    fill(ctx, { x: rect.x + 1, y: rect.y + 8, w: rect.w - 2, h: 1 }, shade(base, -20));
  }
}

function drawLogo(ctx: Ctx, skin: SkinOptions, x = 20, y = 20) {
  const a = skin.accentColor;
  const b = skin.secondaryAccentColor;
  const black = "#020617";
  if (skin.logo === "none") return;
  if (skin.logo === "creeper") {
    px(ctx, x + 3, y + 5, black); px(ctx, x + 5, y + 5, black);
    px(ctx, x + 4, y + 7, black); fill(ctx, { x: x + 3, y: y + 8, w: 3, h: 1 }, black);
  } else if (skin.logo === "skull") {
    fill(ctx, { x: x + 3, y: y + 4, w: 3, h: 3 }, b);
    px(ctx, x + 3, y + 5, black); px(ctx, x + 5, y + 5, black); px(ctx, x + 4, y + 7, b);
  } else if (skin.logo === "star") {
    px(ctx, x + 4, y + 4, a); fill(ctx, { x: x + 3, y: y + 5, w: 3, h: 1 }, a); px(ctx, x + 4, y + 6, a);
  } else if (skin.logo === "lightning") {
    px(ctx, x + 5, y + 4, a); px(ctx, x + 4, y + 5, a); px(ctx, x + 4, y + 6, a); px(ctx, x + 3, y + 7, a);
  } else if (skin.logo === "hockey") {
    fill(ctx, { x: x + 2, y: y + 5, w: 4, h: 1 }, a); px(ctx, x + 6, y + 6, a); px(ctx, x + 7, y + 7, a);
  } else if (skin.logo === "heart") {
    px(ctx, x + 3, y + 5, a); px(ctx, x + 5, y + 5, a); fill(ctx, { x: x + 3, y: y + 6, w: 3, h: 1 }, a); px(ctx, x + 4, y + 7, a);
  } else if (skin.logo === "diamond") {
    px(ctx, x + 4, y + 4, b); fill(ctx, { x: x + 3, y: y + 5, w: 3, h: 1 }, b); px(ctx, x + 4, y + 6, b);
  } else if (skin.logo === "dragon") {
    px(ctx, x + 3, y + 4, a); px(ctx, x + 4, y + 5, a); px(ctx, x + 5, y + 6, a); px(ctx, x + 4, y + 7, a); px(ctx, x + 6, y + 5, b);
  }
}

function drawHead(ctx: Ctx, s: SkinOptions) {
  const faces = [
    { x: 8, y: 8, w: 8, h: 8 }, { x: 0, y: 8, w: 8, h: 8 }, { x: 16, y: 8, w: 8, h: 8 }, { x: 24, y: 8, w: 8, h: 8 },
    { x: 8, y: 0, w: 8, h: 8 }, { x: 16, y: 0, w: 8, h: 8 }
  ];
  faces.forEach((r) => { fill(ctx, r, s.skinColor); outline(ctx, r); });
  fill(ctx, { x: 8, y: 8, w: 8, h: 2 }, s.hairColor);
  fill(ctx, { x: 8, y: 10, w: 1, h: 2 }, s.hairColor);
  fill(ctx, { x: 15, y: 10, w: 1, h: 2 }, s.hairColor);
  px(ctx, 10, 12, s.eyeColor); px(ctx, 13, 12, s.eyeColor);
  px(ctx, 11, 15, shade(s.skinColor, -45)); px(ctx, 12, 15, shade(s.skinColor, -45));

  // Outer head layer / hat layer.
  const outer = s.accessory === "helmet" || s.accessory === "visor" ? shade(s.shirtColor, 35) : s.shirtColor;
  if (s.accessory !== "none") {
    fill(ctx, { x: 40, y: 8, w: 8, h: 8 }, outer);
    fill(ctx, { x: 40, y: 8, w: 8, h: 2 }, s.accentColor);
    if (s.accessory === "mask") fill(ctx, { x: 40, y: 11, w: 8, h: 3 }, "#020617");
    if (s.accessory === "goggles" || s.accessory === "visor") {
      fill(ctx, { x: 41, y: 11, w: 2, h: 2 }, s.accentColor);
      fill(ctx, { x: 45, y: 11, w: 2, h: 2 }, s.accentColor);
      fill(ctx, { x: 43, y: 12, w: 2, h: 1 }, "#020617");
    }
    if (s.accessory === "crown") {
      fill(ctx, { x: 40, y: 8, w: 8, h: 1 }, "#f59e0b");
      px(ctx, 41, 7, "#f59e0b"); px(ctx, 44, 7, "#f59e0b"); px(ctx, 46, 7, "#f59e0b");
    }
  }
}

function drawTorso(ctx: Ctx, s: SkinOptions) {
  const front = { x: 20, y: 20, w: 8, h: 12 };
  pattern(ctx, front, s, s.shirtColor); outline(ctx, front);
  fill(ctx, { x: 20, y: 20, w: 8, h: 2 }, s.accentColor);
  drawLogo(ctx, s, 20, 20);
  [
    { x: 16, y: 20, w: 4, h: 12 }, { x: 28, y: 20, w: 4, h: 12 }, { x: 32, y: 20, w: 8, h: 12 },
    { x: 20, y: 16, w: 8, h: 4 }, { x: 28, y: 16, w: 8, h: 4 }
  ].forEach((r) => pattern(ctx, r, s, s.shirtColor));
}

function drawLimbs(ctx: Ctx, s: SkinOptions) {
  const armW = s.model === "slim" ? 3 : 4;
  const armRects = [{ x: 44, y: 20, w: armW, h: 12 }, { x: 36, y: 52, w: armW, h: 12 }];
  armRects.forEach((r) => { pattern(ctx, r, s, s.shirtColor); outline(ctx, r); });
  if (s.sleeveStyle === "short") {
    armRects.forEach((r) => fill(ctx, { x: r.x, y: r.y + 7, w: r.w, h: 5 }, s.skinColor));
  } else if (s.sleeveStyle === "gloves") {
    armRects.forEach((r) => fill(ctx, { x: r.x, y: r.y + 9, w: r.w, h: 3 }, s.shoeColor));
  } else {
    armRects.forEach((r) => fill(ctx, { x: r.x, y: r.y + 10, w: r.w, h: 2 }, s.skinColor));
  }

  const legRects = [{ x: 4, y: 20, w: 4, h: 12 }, { x: 20, y: 52, w: 4, h: 12 }];
  legRects.forEach((r) => { fill(ctx, r, s.pantsColor); outline(ctx, r); fill(ctx, { x: r.x, y: r.y + 9, w: r.w, h: 3 }, s.shoeColor); });

  // Fill remaining atlas surfaces so imports do not show transparent seams.
  [
    { x: 40, y: 20, w: 4, h: 12 }, { x: 48, y: 20, w: 8, h: 12 }, { x: 32, y: 52, w: 4, h: 12 }, { x: 40, y: 52, w: 8, h: 12 }
  ].forEach((r) => pattern(ctx, r, s, s.shirtColor));
  [
    { x: 0, y: 20, w: 4, h: 12 }, { x: 8, y: 20, w: 8, h: 12 }, { x: 16, y: 52, w: 4, h: 12 }, { x: 24, y: 52, w: 8, h: 12 }
  ].forEach((r) => fill(ctx, r, s.pantsColor));
}

export function renderSkinToCanvas(canvas: HTMLCanvasElement, skin: SkinOptions, scale = 1) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  canvas.width = 64 * scale;
  canvas.height = 64 * scale;
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.scale(scale, scale);
  drawHead(ctx, skin);
  drawTorso(ctx, skin);
  drawLimbs(ctx, skin);
  ctx.restore();
}
