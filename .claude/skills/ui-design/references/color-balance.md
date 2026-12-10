# Color balance: 60:30:10

Too many competing accents make a screen noisy and drain focus from what matters.

## 5. The rule
| Share | Role | Typical use |
|---|---|---|
| ~60% | dominant | page background, large neutral areas |
| ~30% | secondary | cards, panels, sidebar, structure |
| ~10% | accent | primary buttons, active nav item, key numbers, links, focus ring |

- Limit the palette by role. One accent hue for brand/actions; status colors (success / warning / danger) are semantic and used sparingly, not decoratively.
- Accent marks *the* thing to look at or do on that screen. If five things are accent-colored, nothing is.
- Neutral first: build the screen in 60/30 neutrals, then add accent only where it earns attention.
- Don't give each KPI card, badge, chart series, and icon its own bright color on the same view. Group related items under one hue; use tone variants (tint backgrounds, `/15` alpha) for secondary emphasis.
- Check contrast (text ≥ 4.5:1) in both light and dark themes.

### Applied in this project
- Avatars are neutral (initials on slate/zinc), not a random hue per person.
- Pipeline stages use gray → blue → indigo (accent family) → amber → green; no extra violet.
- Charts may use a categorical palette (series must be distinguishable) but the primary series is the accent.

## Don'ts
- Multiple strong accents competing in one region.
- Large areas of accent color (filled hero blocks, full-width colored cards) outside deliberate moments.
- Using color as the only signal (add icon or text).

## Verify
Blur or desaturate the screenshot: the accent should still point at the primary action. Count accent hues in view: one main accent, plus semantic status colors only where they carry meaning.
