# Design System — UX Reflections® (Luxury Monochrome Obsidian × 3D Frosted Glass)

Generated from the built implementation (`index.html`, `styles.css`, `app.js`). Replaces all colored gradients with restrained architectural monochrome: deep OLED obsidian, smoked charcoal glass with soft internal ash-silver diffusion and crisp `1px` strokes, interactive zero-dependency 3D WebGL frosted-glass ovals, and Swiss neo-grotesque typography.

## Palette

| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `#020203` | Deep OLED obsidian canvas |
| `--bg-2` | `#060608` | Alternating tonal band (`#clarity`, `#pricing`) |
| `--surface` / `--surface-2` | `#0a0a0d` / `#111115` | Smoked graphite frosted glass surfaces |
| `--ivory` | `#f6f6f7` | Crisp alabaster primary ink |
| `--ivory-soft` | `rgba(240, 240, 244, 0.72)` | Secondary body copy (WCAG AAA) |
| `--ivory-faint` | `rgba(226, 226, 232, 0.62)` | Uppercase mono labels & timestamps (WCAG AA over smoked glass) |
| `--lime` | `#f4f4f6` | Alabaster signal accent & primary pill buttons |
| `--glass-inset` | `inset 0 1px 0 rgba(255,255,255,0.11), inset 0 -1px 0 rgba(255,255,255,0.03)` | Tactile glass edge highlight |
| `--line` / `--line-soft` / `--line-strong` | `rgba(255,255,255, 0.09 / 0.055 / 0.22)` | Architectural translucent strokes |

## Typography (Swiss Neo-Grotesque)

- **Display:** `Archivo` (`500`/`600`, ALL-CAPS, tight leading `0.88`, negative tracking `-0.042em` to `-0.048em`) — solid filled text throughout (zero outline strokes), using crisp alabaster `#f6f6f7` paired with muted silver `rgba(246,246,247,0.46–0.62)` for editorial contrast.
- **Body & UI:** `Inter` (`400`/`500`/`600`) for editorial manifesto lead text, studio quote, navigation, cards, and UI controls.
- **Meta, Live Clocks & Tabular Figures:** `IBM Plex Mono` (`400`/`500`/`600`, `tabular-nums`, uppercase `0.08em` tracking).

## Interactive 3D Monochrome Glass & Structure

- **Persistent interactive 3D frosted-glass ovals (`.bg-stage` / `#heroCanvas`):** Fixed full-viewport real-time WebGL 3D implicit-surface raymarcher (zero external libraries, sub-resolution `<=1280px` frosted-glass scaling with edge anti-aliasing, `20` steps + `4`-tap tetrahedron normals, cached scroll height, `visibilitychange` pause) running smoothly across the entire page behind translucent smoked-glass cards without heavy full-card `backdrop-filter` stalls. Responds to pointer tilt/light orbit, click-and-drag 3D rotation on open background space, and full-page scroll progress (`0 → 1`).
- **Performance discipline:** No global film-grain overlay, compositor-only `.reveal` transforms, `rAF`-batched/diffed manifesto scroll updates, on-demand cursor loop, zero forced layout reads during scroll, and trimmed Google Font weights (`Archivo 500/600`, `Inter 400/500/600`, `IBM Plex Mono 400/500`).
- **All layouts and content preserved:** Hero staggered poster, scroll-luminance manifesto, frosted translucent work plates (`Vayana`, `Fleetverse`, `Rediff`), Clarity Lab splitter, Capabilities ledger, Studio plate + world clocks, static region-locked Pricing (`India -> INR`, `Europe -> EUR`, `elsewhere -> USD`, detected client-side via time zone + locale fallback), FAQ accordion, Finale, solid subtle `UX REFLECTIONS` footer wordmark, Case-Study Drawer, and Contact Dialog.
