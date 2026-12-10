# Navigation menus: pointer intent (diagonal movement)

## Problem
When a user opens a submenu, navbar dropdown, or hover card and moves the pointer **diagonally** to a target inside it, the pointer brushes other items on the way:
- the submenu closes before it can be reached;
- on a horizontal navbar the pointer grazes the neighbouring trigger and the open menu swaps to the wrong one.

## Three approaches (pick #3)
1. **Long close delay (~500ms):** diagonal paths survive, but every submenu is slow to close and the whole navigation feels sluggish. Don't.
2. **Two-corner safe triangle** (pointer → the two nearest corners of the target): items under a pointer that stopped inside the triangle become "dead", and on cards the shortest path can leave the triangle and close it. Don't rely on it alone.
3. **Five-point safe zone + 50ms stop (use this):**
   - Polygon = previous pointer position + **all four corners** of the open menu/card (5 points).
   - **Recompute on every `pointermove`.** The pointer is "safe" while its new position stays inside the polygon built from the previous one; once the user turns away it's immediately outside and normal hover behaviour resumes. No long delay.
   - While safe, **hold back** hover-driven closes/switches. If the pointer **stops** for ~**50ms**, apply the held-back change so the item under the pointer responds.
   - Reaching the target (pointer inside its box) ends protection.
   - Same rule for submenus, navbar dropdowns, and hover cards.

## Implementation in this project
- `src/lib/safeZone.ts`: pure geometry: `hull`, `inBox`, `inSafeZone(prev, p, targetBox)` (convex hull of 5 points + point-in-convex-polygon).
- `src/hooks/useIntentMenu.ts`: controlled-state wrapper for Base UI `NavigationMenu`:
  ```tsx
  const nav = useIntentMenu<string>()           // stopMs defaults to 50
  <NavigationMenu.Root value={nav.value} onValueChange={nav.onValueChange}>
    <NavigationMenu.Item value="Penjualan">…</NavigationMenu.Item>
    …
    <NavigationMenu.Popup ref={nav.popupRef} …>
  ```
  `onValueChange` calls `eventDetails.cancel()` when `reason === 'trigger-hover'` and the pointer is inside the safe zone, remembers the pending value, and applies it after the pointer stops for `stopMs` (or immediately when the pointer leaves the zone). Items need explicit `value`s.
- Used by both the top-level menu and the nested submenu in `src/components/layout/NavMenu.tsx` (each has its own hook instance and popup ref).
- Base UI's own `delay`/`closeDelay` default to 50ms; keep them short. Never raise them to compensate.

## Rules
- Do connect the pointer to 4 corners (5 points); redraw on every move; use ~50ms stop; apply to submenu, navbar, and hover cards alike.
- Don't use ~500ms delays; don't rely on a 2-corner triangle; don't freeze the zone once the pointer has turned away.
- Keep keyboard support: arrow keys / Enter / Escape and `:focus-visible` still open, move through, and close menus; pointer intent only affects hover.
- Keep the hover bridge (a transparent strip between trigger and popup, `before:` pseudo-element) so a straight move across the gap never drops hover; see `interaction-hit-areas.md`.

## Verify
Open a dropdown and move diagonally toward a far item across neighbouring triggers/rows: the menu stays and doesn't switch. Move toward the neighbour on purpose: it switches immediately. Stop on a neighbour while inside the zone: it activates after ~50ms. Turn back/away: the menu closes at normal speed. Tab/arrow/Escape still work.
