# Depth and surfaces: layered shadows + elevation

Flat or colliding surfaces make hierarchy hard to read, especially in dark UI.

## 3. Three-layer depth
Build depth from three layers instead of a single heavy shadow:

| Layer | Role | Example (dark UI, from the source) |
|---|---|---|
| Ambient shadow | large, soft, spread: the object floats | `0 24px 48px -12px #00000073` |
| Contact shadow | small, tight, near the edge: the object touches the surface | `0 2px 4px #00000099` |
| Edge highlight | 1px light line on the top inner edge: catches light | `inset 0 1px 0 #FFFFFF14` |

```css
.raised {
  box-shadow:
    0 24px 48px -12px #00000073,
    0 2px 4px #00000099,
    inset 0 1px 0 #FFFFFF14;
}
```
Tailwind 4: `shadow-[0_24px_48px_-12px_#00000073,0_2px_4px_#00000099,inset_0_1px_0_#FFFFFF14]`, or define it once as a theme token (`--shadow-raised` in `@theme`) and use `shadow-raised`.
- Reserve it for elements that should stand out (modals, popovers, menus, drawers, floating cards), not every card.
- In light UI the same structure applies with lighter shadow alpha and a white highlight; tune alpha, keep the three layers.
- Don't rely on a single big blurry shadow, and don't stack heavy shadows on every surface.

## 4. Surface elevation (dark UI): lighter = closer
In dark mode, higher layers get progressively lighter surfaces, so hierarchy is readable without heavy shadows.

| Level | Role | Value (source) | Tailwind |
|---|---|---|---|
| BASE | page background | `#09090B` | `zinc-950` |
| PRIMARY | cards, panels, sidebar | `#18181B` | `zinc-900` |
| ELEVATED | raised items inside cards, hovered rows, inputs | `#27272A` | `zinc-800` |
| OVERLAY | modals, popovers, menus, tooltips | `#3F3F46` | `zinc-700` |

- Map every component to a level; a child is never darker than its parent surface.
- Define tokens (`--surface-base/primary/elevated/overlay`) per theme and reference them, instead of picking zinc shades ad hoc per component.
- Borders between levels: subtle (`zinc-800`/`white/10`), not bright.
- Combine with the three-layer depth for overlays only.

### Applied in this project (`src/index.css`, `ui/index.tsx`)
- Token `shadow-raised` (CSS var `--raised`, light + dark values) = the three layers; used by Modal, Drawer, menus, command palette, toast, dragged card.
- Mapping used: page `zinc-950` → cards `zinc-900` → inner items/columns/inputs `zinc-800` → **overlays `zinc-800` with `border-zinc-700`** and hover rows `zinc-700`. Overlays use 800 (not 700) so rows and inputs inside them still have a lighter step to move to; use `zinc-700` for small floating things like tooltips.
- A control track that must stay distinguishable on any surface (e.g. `Tabs` background) uses `dark:bg-black/25` instead of a fixed zinc step.
- Inside overlays, change the three together: background (`dark:bg-zinc-800`), border (`dark:border-zinc-700`), hover (`dark:hover:bg-zinc-700`), or the hover disappears into the background.

## Don'ts
- Same surface color for page, cards, and popovers (flat).
- Making a higher layer darker than the one beneath it in dark mode.
- Compensating for missing elevation steps with big black shadows (they barely show on dark backgrounds).

## Verify
Squint at the dark screen: you can tell page vs card vs raised vs overlay by lightness alone. Modals/menus show all three depth layers. Hover/active rows use the ELEVATED step.
