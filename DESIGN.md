# DESIGN.md - Remilya Portfolio (`Electric Ultraviolet // Rokkenjima Archive`)

## Overview
Personal portfolio, localization archive, and open-source showcase for **Remilya (İlker Ağırkaya)** at `https://remilya.dev/`.

The visual system pairs **Remilya's OC mascot identity (`R / REMILYA` hand-drawn catgirl mascot emblem)** and an **Electric Ultraviolet dark color spectrum** with **Persona-style `15°` diagonal polygon stage choreography** and **full-screen `100svh` Scroll-Deck pacing**.

---

## Core Visual Rules
1. **Electric Ultraviolet Dark Series (Zero White Washout)**: Every stage and all six `15°` diagonal slices stay in deep, saturated Ultraviolet tones (`#3b0764` -> `#5b21b6` -> `#2e1065` -> `#6b21a8` -> `#4c1d95` -> `#7e22ce`) separated by `8px` obsidian-black `#080312` diagonal cuts. Stark white backgrounds and pale pastel fills are avoided.
2. **Opaque Graphic Surfaces & Crisp Cuts**: Never use blurry SaaS glassmorphism (`backdrop-filter: blur`). Surfaces use solid opaque fills, `2px-3px solid` ultraviolet borders (`#8b5cf6` / `#c4b5fd`), and `4px-10px` hard offset shadows. Pixel-art showcases use lossless WebP assets with `image-rendering: pixelated` (`.is-pixel`).
3. **Authentic Mascot Branding & Bespoke Vector Glyphs**: Hero centerpiece, navbar emblem, favicons (`favicon-64.png`, `favicon.svg`, `apple-touch-icon.png`), and OpenGraph card feature Remilya's custom OC mascot logo. UI icons live in an inline `<svg><symbol>` sprite (`#i-danmaku`, `#i-torii`, `#i-quill`, `#i-butterfly`, `#i-katana`, `#i-scarlet`, `#i-voice`, `#i-reel`).
4. **Compositor-Friendly Motion**: Scroll-deck transitions, diagonal `clip-path: polygon(...)` sweeps, timeline line draws (`scaleX`), `<canvas id="cursorFx">` electric ultraviolet butterflies, and `<canvas id="sakugaFx">` procedural anime micro-interactions (`js/sakuga-fx.js`, adapted from MIT-licensed `sakuga-vfx`) respect `prefers-reduced-motion: reduce`.

---

## Color Tokens

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--ink` | `#080312` | Primary Obsidian-Ultraviolet page canvas, `8px` diagonal slice seams, and hard dark buttons |
| `--ink-raise` | `#110622` | Deep Ultraviolet raised cards and alternating stage canvas |
| `--ink-panel` | `#1b0a36` | Elevated Ultraviolet panel frames and badge fills |
| `--paper` / `--paper-pure` | `#ede9fe` / `#f5f3ff` | Soft Ultraviolet Mist & crisp display typography |
| `--uv-royal` | `#3b0764` | **Slice 1 (`Scarlet Survivors`)** Deep Royal Amethyst fill |
| `--uv-core` | `#5b21b6` | **Slice 2 (`Gensokyo 1:1`)** Core Electric Violet fill |
| `--uv-midnight` | `#2e1065` | **Slice 3 (`Higurashi TR`)** Midnight Ultraviolet fill |
| `--uv-umineko` | `#6b21a8` | **Slice 4 (`Umineko TR`)** Rokkenjima Royal Purple-Amethyst fill |
| `--uv-indigo` | `#4c1d95` | **Slice 5 (`RAIDOU TR`)** Royal Indigo Ultraviolet fill |
| `--uv-electric` | `#7e22ce` | **Slice 6 (`Scarlet Savior`)** Vivid Electric Ultraviolet fill |
| `--violet` / `--amethyst` | `#7c3aed` / `#9333ea` | Primary CTAs, active tabs, and hard offset shadows |
| `--uv-border` / `--lavender` | `#8b5cf6` / `#c4b5fd` | Card borders, kickers, mono route pills, and `.cap` accents |
| `--scarlet` / `--scarlet-rose` / `--scarlet-gold` | `#be123c` / `#fb7185` / `#fde68a` | Scarlet Press Spotlight (`#press`), Hero Breaking-Press ribbon, and First Turkish Dev milestone badges |

---

## Stage Architecture (`100svh` Scroll Deck)
1. **`#top` - Hero**: Asymmetric two-column poster + Breaking-Press Scarlet ribbon + Remilya OC Mascot (`assets/remilya-mascot.webp`) over a rotated ultraviolet Persona frame with project chips underneath (led by **Scarlet Survivors**).
2. **`#press` - Press & Rankings (`Touhou Garakuta / 東方我楽多叢誌 Extra Edition`)**: Full-screen `100svh` Japanese-zine front page celebrating **Scarlet Survivors** as the first Turkish developer feature on Touhou Garakuta (`2026-12-06`), `9× #1` organic itch.io rankings, and live Google Play release, with direct Touhou Garakuta, Google Play (`.btn-play`), itch.io, OST, and Press Kit links.
3. **`#library` - Featured Projects (`7-Stop Sticky 15° Polygon Stage`)**:
   - **Stop 1 (`#3b0764`)**: Scarlet Survivors (`Godot 4` Touhou 6 danmaku survivors live on Google Play, Windows, Linux/Steam Deck & Web) + Touhou Garakuta press badge + `v2.1` EN/JP 16:9 trailer facade (`youtube-nocookie.com`) + BOOTH & Scarlet Neko Pack links
   - **Stop 2 (`#5b21b6`)**: Gensokyo 1:1 Interactive Atlas (`remilya.dev/Gensokyo/`)
   - **Stop 3 (`#2e1065`)**: Higurashi When They Cry TR (`remilya.dev/Higurashi/`) + embedded YouTube showcase video & live `TR / EN / 日本語` dialogue switcher
   - **Stop 4 (`#6b21a8`)**: Umineko When They Cry TR (`remilya.dev/Umineko/`) + Special Tea Party trailer preview & live `TR / EN / 日本語` Beatrice Red Truth switcher
   - **Stop 5 (`#4c1d95`)**: RAIDOU Remastered TR (`100%` PC Turkish patch)
   - **Stop 6 (`#7e22ce`)**: Scarlet Savior (`itch.io` Ren'Py psychological horror visual novel)
   - **Stop 7 (`is-comp`)**: Alternating `+15° / -15°` (`/ \ / \ /`) 6-shard Electric Ultraviolet panorama. Prior slices fold into clickable `.is-sliver` tabs on steps `2-6`.
4. **`#work` - Open-Source Tools**: Crisp `2×2` graphic cards for `VOICEVOX Expressive TTS`, `Scroll-Hero`, `Watermark-Deksmo`, and `Deksmo WebGrab`.
5. **`#translations` - Manga Translations**: Interactive 3-volume cover fan + active dossier for *Umineko Episode 1*, *Umineko Episode 2*, and *Re:Zero Arc 1*.
6. **`#experience` - Background & Tools**: Connected 4-node graphic timeline + core technology strip.
7. **`#contact` - Contact & Short Routes**: Social cards + permanent `remilya.dev` short-route index.
