Gamified UI changes

What I changed:

- Replaced basic styling with a gamified neon HUD design in `style.css`.
- Added font imports (`Press Start 2P`, `Orbitron`) for retro/pixel and sci-fi styles.
- New utility classes:
  - `.app` and `.panel` — main container look and glassy panel.
  - `.hud` — top HUD row.
  - `.score` — score display inside HUD (element `#score`).
  - `.pixel` — use on headings to get pixelated font.
  - `.buttons` — buttons area (existing HTML uses this already).
  - `.btn--accent`, `.btn--ghost` — alternative button styles.
  - `.meter` and `.meter > i` — a progress meter (meter fill element `#meterFill`).
  - `.floating-badge` — floating level badge with `.floating` animation.
  - `.pulse`, `.small`, `.hint` — small utilities.

How to preview:

1. Open `index.html` in a browser (double-click or serve with a simple static server).
2. The HUD and neon styles will display; update `#score` or `#meterFill` via your JS to reflect state.

Notes on fonts and offline use:
- Fonts are loaded from Google Fonts. If offline, remove the `@import` in `style.css` and substitute system fonts.

If you want, I can update `script.js` to animate the score and meter when you play rounds.
