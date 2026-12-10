# Tap target size: small icon, big target

## Problem
An icon button sized to its icon (e.g. `width: 24px; height: 24px; padding: 0`) has a 24px hit area. Taps that land slightly off the icon do nothing.

## Rule
Keep the icon visually small, but make the interactive target at least **44×44px** (Apple HIG: 44×44pt) by adding padding around the icon.

1. Never leave an icon button with `padding: 0` if its hit area is under 44×44.
2. Pad the icon: 24px icon + `10px` on each side = 44px.
3. Check spacing between adjacent icon buttons: expanded targets must not overlap. Reduce the layout `gap` rather than shrinking the target.

## CSS
```css
/* Before */
.icon-btn { width: 24px; height: 24px; padding: 0; }

/* After */
.icon-btn { padding: 10px; } /* 24 + 20 = 44px */
```

## Tailwind 4 / React
```tsx
// 24px icon (size-6) + p-2.5 (10px) = 44px
<button aria-label="Archive" className="rounded-lg p-2.5 hover:bg-slate-100">
  <Archive className="size-6" />
</button>
```
Other icon sizes: target = icon + 2 × padding ≥ 44. Examples: 20px icon → `p-3` (12px); 18px icon → `p-3.5` (13px); 16px icon → `p-3.5` plus `min-size-11`, or simply `size-11 grid place-items-center`.
Shortcut that works for any icon size: `size-11 inline-grid place-items-center` (44px = `size-11`).

## Retrofitting an existing UI (lessons from this project)
- Enlarging the button grows the layout. In headers/rows where height must not change, offset with a negative margin equal to the extra size on that side: 18px icon in `size-11` → `-m-2`; 16px icon → `-m-3.5`. Keep the margin on the button, not the container.
- Anything absolutely positioned relative to the old small button (e.g. a notification badge at `-right-0.5 -top-0.5`) now sits at the corner of the *44px* box. Re-anchor it to the icon (`right-1 top-1`).
- Close buttons in modal/drawer headers and "add"/"delete" icons in dense lists are the usual offenders; grep for `<button` containing only an icon (`size={14..20}`).

## Text buttons and inline actions count too
Not only icon buttons: a bare `<button className="text-xs text-indigo-600">+ Jadwalkan</button>` (text/inline actions in card headers, table headers, pagination, menu footers) has no padding, no hover surface, no press feedback and a tiny hit area. It looks unfinished next to real buttons.
- **Never style a one-off `<button>` for an action.** Route every button through the shared `Button` component (`src/components/ui/index.tsx`) so it gets the same press feedback, hover surface, disabled state, focus ring, and size rules. A new variant is better than a new ad-hoc class string.
- Variants: `primary`, `ghost` (bordered), `danger`, `text` (accent, borderless), `dangerText`, `quiet` (inherits color, hover surface only). Sizes: `md`, `sm`.
- `sm` is visually compact (`h-8`) but extends its hit area to 44px tall with a `::before` (`-inset-y-1.5`, `-inset-x-1`) so neighbours with `gap-2` don't overlap. Use it in dense places (card headers, table headers, pagination).
- Align text-only buttons optically with neighbouring text using a negative margin equal to their horizontal padding (`-ml-2.5` in table headers).
- Remaining exceptions are full-width menu rows (`role="menuitem"`), which are already large.
- Audit command: `grep -rn "<button" src | grep -v press` and review every hit.

## Pitfall: borders shrink the pseudo-element hit area
An absolutely positioned `::before` is positioned against the element's **padding box**, so a 1px border (even `border-transparent`) reduces the result by 2px per axis. `size-8` (32px) with `before:-inset-1.5` (6px) is only 42px, not 44. Compute `inset = (44 − (size − 2 × border)) / 2`: 32px → `-inset-[7px]`, 40px → `-inset-[3px]`, 24px → `-inset-[11px]`, 20px bordered checkbox → `-inset-[13px]`. Always **measure** instead of trusting arithmetic: for each control take `max(getBoundingClientRect(), parseFloat(getComputedStyle(el, '::before').width) + 2 × border)` in the browser and flag anything under 44.

## Notes
- Don't enlarge the icon to reach 44px; enlarge the button.
- If the visible chrome (background/border) should stay small, keep the 44px hit area but draw the visual smaller (e.g. pseudo-element for the hit area, same technique as `interaction-hit-areas.md`).
- Dense desktop-only UIs may go below 44px deliberately, but never below 24×24 (WCAG 2.2 AA minimum); touch/mobile-capable UI should use 44.

## Verify
Inspect the button in devtools: computed width and height are ≥ 44px. Tap just outside the glyph: it still activates. Neighbouring buttons' boxes do not overlap.
