# Microinteractions: make it move well

A UI can look right (design identical, features identical) and still "move cheap": state changes snap instantly, lose spatial context, or ignore input mid-animation. Add motion to state changes **without changing the visual design or features**.

## Global rules (apply to every item below)
- **Snappy**: feedback 100–150ms, small state changes 150–300ms. Never block clicks or make the user wait for an animation.
- **Interruptible**: a new input retargets from the *current* value/velocity. Prefer CSS transitions (they retarget automatically) or springs over keyframe animations that must finish.
- **Animate `transform` and `opacity`** (not width/top/left) where possible. Exceptions below where size is the point.
- **`prefers-reduced-motion`**: remove movement (translate/scale/rotate/parallax), keep instant or fade-only state changes.
  ```css
  @media (prefers-reduced-motion: reduce) { *, ::before, ::after { transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; } }
  ```
- **Hover-only effects** (magnetic, spotlight) are for fine pointers only: `@media (hover: hover) and (pointer: fine)`.
- **Hover must have a keyboard twin**: anything revealed on `:hover` is also revealed on `:focus-visible`.
- Don't change the design to chase an effect. Don't animate everything; pick the interactions the screen actually has.

## The 13

1. **Button press**: `:active { transform: scale(0.96) }` (0.96–0.98), transition `transform 100–150ms`, returns to 1.
   Tailwind: `transition-transform active:scale-[0.96]`.
2. **Tab indicator**: one shared indicator element; animate its position **and** width together to the active tab (measure the tab, set `translateX` + `width`, or use a layout animation). Don't fade separate per-tab backgrounds.
3. **Number counter**: interpolate old → new value (rAF or spring); always `font-variant-numeric: tabular-nums` (Tailwind `tabular-nums`) so digits don't shift width. Never let a metric jump instantly.
4. **Expanding cards**: grow from the card's current position/size so the user keeps their place (FLIP, or `grid-template-rows: 0fr → 1fr` for height). Don't teleport content or push the anchor off-screen.
5. **Magnetic buttons** (desktop pointer only): on `pointermove` compute cursor offset from button center, clamp to **max 10px**, apply `translate3d(x, y, 0)`; reset to 0 on `pointerleave`. Skip on touch and reduced motion.
6. **Mouse spotlight** (pointer only): on `pointermove` set `--x`/`--y` on the card; render a soft `radial-gradient(circle at var(--x) var(--y), ...)` under content. Subtle, low opacity.
7. **Icon morphing**: transition between icons (hamburger ↔ ×) with `rotate(±45deg)` over ~300ms (or SVG path morph), not an instant swap.
8. **Expanding buttons**: reveal the label (`+ New project`) on `:hover` **and** `:focus-visible` via width/opacity transition. Keep an `aria-label`; never rely on hover alone to show important text.
9. **Slide direction**: track direction in steppers/page flows. Forward enters from the right (`+X`), back enters from the left (`-X`); exiting content leaves the opposite way.
10. **Animated sorting**: when sort order changes, rows animate to their new positions (FLIP / layout animation), not re-render in place.
11. **Drag and drop**: while dragging, siblings shift out of the way in real time to show the drop slot; the dropped item settles into place. Don't wait until release to rearrange.
12. **Interruptible animations**: if the user changes their mind mid-transition (toggle twice, hover out early), retarget from the current state. No waiting for completion, no jump to start.
13. **Animated undo**: deleting animates the item out (collapse + fade) and shows Undo; undo animates it back into its original position, not appended at the end.
   Pattern: (a) row collapses via `grid-template-rows: 1fr → 0fr` + `opacity 0` (200ms) on a `grid` wrapper with an `overflow-hidden min-h-0` child; put spacing as padding *inside* the wrapper (not `space-y`/margin) so there is no jump when it unmounts; (b) call the real delete after the animation; (c) the delete action stores `{item, index}` and shows a toast with an **Undo** button (~6s); (d) a `restore` reducer action re-inserts at the original `index`; (e) new/restored rows enter with the reverse keyframe (`from { grid-template-rows: 0fr; opacity: 0 }`). Disable the delete button while leaving. Reference: `TaskRow` in `src/components/dashboard/Widgets.tsx`, `deleteTask` in `src/store/crm.tsx`, `Toast` in `src/components/ui/index.tsx`.

## Reusable pieces in this project (no animation library)
- `src/hooks/useTween.ts`: eases a number to a target (rAF, cubic ease-out, retargets from the current value, instant under reduced motion). Use with a numeric value + `format` function (see `KpiCard`), plus `tabular-nums`. Don't tween preformatted strings.
- `src/hooks/useFlip.ts`: FLIP for lists via the Web Animations API. `const flip = useFlip(ids.join()); <tr key={id} ref={flip(String(id))}>`. Rows that stay on screen slide to their new position when order changes; rows entering/leaving are not animated by it.
- `Tabs` in `src/components/ui/index.tsx`: single sliding indicator (measured `offsetLeft`/`offsetWidth`, `transform` + `width` transition, no animation on first render).
- `press` utility in `src/index.css`: button press scale.

## Implementation notes for this stack
- CSS/Tailwind covers 1, 3 (tabular-nums), 6, 7, 8, 9 (with classes toggled by direction), and reduced-motion. Items 2, 4, 10, 11, 13 need FLIP or a layout-animation library (e.g. Motion); add one only when the project needs several of them, and look up its current docs first.
- Use `motion-safe:` / `motion-reduce:` Tailwind variants for reduced motion.

## Don'ts
- No slow animations (>~300ms for UI feedback) that block interaction.
- No instant jumps for counters, tab indicators, sorting, or undo.
- No reacting only after drop in drag and drop.
- No hover-only reveal without `:focus-visible`.
- No magnetic/spotlight on touch devices.

## Verify
Click rapidly / toggle mid-animation: no jump or stall. Tab through with the keyboard: hover-revealed content appears on focus. Enable "reduce motion" in OS settings: no movement remains. Numbers don't wobble while counting.
