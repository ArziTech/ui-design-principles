# Background patterns: follow the layout, fade, mean something

A UI can look cheap/flat; a pattern can lift it, but only when it follows the layout. A uniform, full-bleed pattern pasted behind everything makes it look worse.

## Rules
1. **Start with a quiet pattern** (grid, dots, lines, diagonal, checker) at low opacity (~10–28%). It's texture, not content.
2. **Snap it to the layout.** Pick a cell size that divides the surrounding spacing, and anchor the pattern origin to the content edge so grid lines land on the edges of buttons, text and cards. Examples: 16px cells with `p-4`, 24px cells with `p-6`, 8px diagonal with `p-4`. Use sizes on the 4px scale (see `radius-and-spacing.md`). Responsive padding → change the size with the padding (`[--pat-size:16px] lg:[--pat-size:24px]`) and set origin = padding (`[--pat-x:var(--pat-size)]`).
3. **Fade it.** Mask the pattern so it dissolves (ellipse from the center, linear toward one side, or from the top). A pattern that fades looks expensive; an even full-strength one looks cheap.
4. **Make room for text.** If dots/lines cross a headline or body copy, fade the pattern out around the text (a "hole" behind it) so it never fights legibility.
5. **Let the pattern carry meaning, not just decoration.**
   - Unavailable/disabled slots → diagonal hatch.
   - Danger zone (destructive action) → red diagonal hatch fading toward the button, so the area reads as dangerous. Layout: a **title** (e.g. "Reset data", `font-semibold`) above the explanation text on the left, the **red (`danger`) button on the right** (`flex justify-between`), hatch strongest next to the button (`pattern-fade-end`). Don't use a neutral/ghost button in a danger zone, and don't stack the button under the text.
   - Empty/drop zones → light hatch or dots inside a dashed border.
6. Optional (video demo, not implemented here): the fade's center can follow the pointer on fine-pointer devices to give the user a reason to stay. If you add it, gate with `(hover: hover) and (pointer: fine)` and reduced-motion.

## Implementation in this project (`src/index.css`)
Utilities in `@layer components` (so Tailwind utility classes like `[--pat-size:8px]` can override the variables):
- Tokens: `--pat` (neutral line colour, light/dark), `--pat-danger`.
- Pattern: `.pattern` + one of `.pattern-grid`, `.pattern-dots`, `.pattern-diagonal`.
- Fade: `.pattern-fade-top`, `.pattern-fade-start`, `.pattern-fade-end`, `.pattern-fade-ellipse` (mask-image).
- Variables: `--pat-size`, `--pat-line`, `--pat-x`, `--pat-y`.
- Usage: an absolutely positioned, decorative element: `<div aria-hidden className="pattern pattern-diagonal pattern-fade-start [--pat-line:var(--pat-danger)] [--pat-size:8px]" />` inside a `relative overflow-hidden` container, with the real content in a `relative` sibling so it sits above.

Applied: page header grid (24px / 16px, fading from top, aligned to the page padding, in `Layout.tsx`); danger/reset block in `SettingsPage.tsx`; empty kanban column in `PipelineBoard.tsx`.

## Confirmed reference: danger zone (approved by the user)
```tsx
<div className="relative overflow-hidden rounded-lg border border-rose-200 p-4 dark:border-rose-500/30">
  <div aria-hidden className="pattern pattern-diagonal pattern-fade-end [--pat-line:var(--pat-danger)] [--pat-size:8px]" />
  <div className="relative flex flex-wrap items-center justify-between gap-4">
    <div className="min-w-48 flex-1">
      <h3 className="text-sm font-semibold">Reset data</h3>
      <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">Explanation of the consequence.</p>
    </div>
    <Button variant="danger">Reset data contoh</Button>
  </div>
</div>
```
Title + description left, red `danger` button right, red hatch strongest beside the button. Confirm step swaps the copy and adds a `ghost` "Batal" next to the button. Implemented in `src/pages/SettingsPage.tsx`.

## Pitfalls
- Put the pattern element **outside** any `space-y-*` container, or it adds a margin to the next child (shift).
- Keep `aria-hidden` and `pointer-events: none`; patterns are not content.
- Don't pattern every card; one or two focal places per screen.
- Check contrast of text over the pattern in light and dark themes.

## Verify
Do grid lines coincide with content edges (no half-cell offsets at the padding edge)? Does the pattern fade out before it reaches text? Is every pattern doing a job (status, danger, empty, page header), not just decoration?
