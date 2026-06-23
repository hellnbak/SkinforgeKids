# Contributing

Thanks for helping improve SkinForge Kids.

## Development

```bash
npm install
npm run dev
```

Before opening a pull request:

```bash
npm run typecheck
npm run lint
npm run build
```

## Design principles

1. Keep it kid-safe by default.
2. Export valid Minecraft-compatible PNG skins.
3. Prefer local/browser-only behavior where possible.
4. Do not add public sharing or user profiles without strong parental controls.
5. Any AI provider integration must return constrained JSON matching `SkinOptions`.

## Good first issues

- Add more safe themes.
- Improve pixel art patterns.
- Add better 3D preview rendering.
- Add Bedrock `.mcpack` export.
- Add parent PIN controls.
