# SEMON BG STUDIO 2.0 — BG0 AI Engine

Your previous SEMON BG STUDIO interface and branding are retained. The old browser-removal library has been replaced with the BG0 browser package.

## What's changed

- BG0 `@bg0/browser` engine with hardware-aware BiRefNet model selection.
- WebGPU acceleration where available and WebAssembly fallback where supported by BG0.
- Progress messages from the engine.
- Local processing: photos remain in the browser; no image-processing server or API key.
- Original/result preview, choose another, transparent PNG download, drag & drop.

## Deploy on Cloudflare Pages using Git integration (recommended)

This version uses an npm package, so Cloudflare must build it. Do **not** upload this source ZIP as a static drag-and-drop site.

1. Extract this ZIP.
2. Create a new GitHub repository, e.g. `semon-bg-studio`, and upload all files/folders inside this extracted folder. `package.json`, `index.html`, and `src/` must be at the repository root.
3. In Cloudflare Dashboard open **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
4. Select the GitHub repository.
5. Framework preset: **Vite** (or None).
6. Build command: `npm run build`
7. Build output directory: `dist`
8. Save and Deploy.

Cloudflare Pages documentation: https://developers.cloudflare.com/pages/framework-guides/deploy-a-vite3-project/

## Alternative: build locally then Direct Upload

Requires Node.js 20.19+ or 22.12+ and internet access:

```bash
npm install
npm run build
```

Then upload the generated `dist` folder to Cloudflare Pages using Direct Upload.

## Important expectations

- First use downloads the AI model and can take time; leave the page open until it finishes.
- Speed and maximum image size depend on the visitor's device, available memory, and browser GPU support.
- WebGPU is not available in every browser/device. BG0 handles its own supported fallback path, but low-memory devices may still fail on large/high-quality images.
- Hosting on Cloudflare Pages can be free within the plan limits. Model download still requires internet access.
- BG0 source code is Apache-2.0, but the repository notes that model weights have their own licenses. Review `THIRD_PARTY_NOTICES.md` before commercial redistribution: https://github.com/opencoredev/bg0/blob/main/THIRD_PARTY_NOTICES.md

## Project links

- BG0 repository: https://github.com/opencoredev/bg0
- BG0 docs: https://bg0.dev/docs
