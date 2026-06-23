# SkinForge Kids

SkinForge Kids is a kid-safe, open-source AI-style Minecraft skin builder. Kids describe a skin idea, the app converts that prompt into a constrained skin schema, and the browser renders a Minecraft-compatible 64x64 PNG skin.

The default build does **not** use unconstrained image generation. That is intentional: generic image models usually create nice pictures, but not valid Minecraft skin atlases. SkinForge renders the actual PNG layout Minecraft expects.

## Features

- Prompt-to-skin generator with kid-safe filtering
- Minecraft-compatible 64x64 PNG export
- Classic and Slim model support
- Blocky live preview
- Color, logo, accessory, and pattern tweaking
- Local browser gallery using `localStorage`
- Java Edition and Bedrock PC/mobile import instructions
- No account system, no uploads, no public sharing by default
- GitHub-ready project files, license, contributing guide, security policy, and CI

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production build

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## How generation works

```text
Kid prompt
  -> safety filter
  -> deterministic prompt parser
  -> constrained SkinOptions schema
  -> canvas renderer
  -> 64x64 PNG download
```

This gives the app AI-like behavior while keeping output predictable, child-appropriate, and Minecraft-compatible.

## Importing skins

### Minecraft Java Edition

1. Open Minecraft Launcher.
2. Choose Minecraft: Java Edition.
3. Open Skins.
4. Click New Skin.
5. Upload the downloaded PNG.
6. Choose Classic or Slim.
7. Save & Use.

### Minecraft Bedrock PC/mobile

1. Open Minecraft.
2. Open Dressing Room.
3. Choose Classic Skins.
4. Open Owned Skins.
5. Choose Import.
6. Select the downloaded PNG.

Console Bedrock skin importing can be limited. PC/mobile Bedrock and Java are the most reliable targets for custom PNG skins.

## Optional AI integrations

The default implementation uses `AI_PROVIDER=local`. You can add an Ollama or OpenAI-backed schema generator later by replacing `generateSkinOptions()` while keeping the same `SkinOptions` output contract.

The important rule: external models should return structured JSON only. Do not ask them to generate the skin PNG directly.

## Deployment

### DigitalOcean App Platform

1. Push this repo to GitHub.
2. Create a new DigitalOcean App.
3. Select the GitHub repo.
4. Use these defaults:
   - Build command: `npm run build`
   - Run command: `npm run start`
   - Node version: 20+
5. Deploy.

### Docker

A Dockerfile is included:

```bash
docker build -t skinforge-kids .
docker run -p 3000:3000 skinforge-kids
```

## Safety model

The default app intentionally avoids:

- Public galleries
- User accounts
- Kid profile collection
- External image uploads
- Unconstrained image generation
- Server-side storage of generated skins

Browser gallery entries stay in the local browser only.

## License

MIT License. See [LICENSE](./LICENSE).
