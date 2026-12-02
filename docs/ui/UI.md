# UI notes

## Styling approach
Plain CSS, not Tailwind. `src/styles/global.css` is the stylesheet from the original `legacy/index.html`, unchanged. `src/styles/pages.css` adds the inner pages and uses the same tokens (`--navy`, `--blue`, `--cyan`, `--paper`, `--mute`, `--hair`, `--line`, `--display`, `--body`, `--ease`).

## Documented exceptions
- **White overlays on dark/blue backgrounds** (`rgba(255,255,255,.x)`) follow the original design and stay as literals.
- **Brand colours** in the Google Play icon (`Icons.jsx`) are the store's mark.
- **Inline `style`** is allowed only for values that change at runtime or are per-element data: map pin coordinates, `offset-path` routes, animated `offset-distance`, progress-bar widths and the range-input `--p` fill.
- **Status colours** (`#DCFCE7`/`#15803D` success, `#DC2626`/`#B91C1C` error, `#FEF3C7`/`#92400E` draft note) match the original's "Offer accepted" and LIVE badges.
- **Car illustration** (`TopCar.jsx`): tyre, glass, headlight and tail-light colours, the muted traffic-car colours in the hero, and the star-rating gold are illustration colours, not UI tokens.
- **Illustrations** (`Illustrations.jsx`): flat scenes for the Products page use fixed illustration colours (sky, buildings, tyres, glass). Product imagery uses object illustrations, not stock photos of people.
- **Sabi Cash** (`SabiCash.jsx`): coin gradient and the tokenomics chart's fourth colour (`#5B8DB8`) are illustration/chart colours.
