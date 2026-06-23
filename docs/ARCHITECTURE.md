# Architecture

SkinForge Kids is intentionally simple.

```text
Next.js app
  app/page.tsx
  components/SkinBuilder.tsx
  components/BlockyPreview.tsx

API route
  app/api/generate-skin/route.ts

Core library
  lib/safety.ts        prompt validation
  lib/aiSkin.ts        local prompt-to-schema generator
  lib/skinTypes.ts     SkinOptions contract
  lib/skinRenderer.ts  canvas PNG atlas renderer
```

## Why not raw image generation?

Minecraft skins are not normal images. They are 64x64 atlases with specific body-part regions. A generic image model can create a cool character picture that Minecraft cannot import correctly. SkinForge converts prompts into a constrained schema and renders the atlas itself.

## Future provider pattern

External model integrations should follow this contract:

```ts
(prompt: string) => Promise<SkinOptions>
```

The model should never return arbitrary image data. It should return a JSON object that passes validation and is then rendered locally.
