# Interaction hit areas: gaps between list items

## Problem
In a nav list or sidebar laid out with `display: grid` (or flex) and `gap`, the gap belongs to the `<ul>`, not to the `<a>`. Moving the cursor across the gap drops the hover state (flicker), and clicking in the gap activates nothing.

## Rule
Extend each link's hit area over the gap above it, so the gap is part of the link below.

1. `position: relative` on `li > a`.
2. For every link after the first (`li + li > a`), add a `::before` that fills the gap directly above:
   - `content: ""`
   - `position: absolute`
   - `inset-inline: 0`
   - `bottom: 100%`
   - `height: var(--gap)` (must equal the list's actual gap)

## CSS
```css
ul {
  --gap: 0.25rem;
  display: grid;
  gap: var(--gap);
}

li > a { position: relative; }
li + li > a::before {
  content: "";
  position: absolute;
  inset-inline: 0;
  bottom: 100%;
  height: var(--gap);
}
```

## Tailwind 4 equivalent (verified in this project's build)
Put the gap on the list as a variable, and the `::before` on each link after the first (`not-first:`):
```tsx
<nav className="grid gap-(--gap) [--gap:--spacing(1)]">
  {items.map(item => (
    <NavLink key={item.to} to={item.to}
      className="relative flex items-center ... not-first:before:absolute not-first:before:inset-x-0 not-first:before:bottom-full not-first:before:h-(--gap) not-first:before:content-['']">
      ...
    </NavLink>
  ))}
</nav>
```
Reference implementation: `src/components/layout/Sidebar.tsx`. `space-y-*` also leaves dead margins between items; switch to `grid gap-(--gap)` and keep `--gap` equal to the gap.

## Notes
- Vertical lists use `bottom: 100%`. For horizontal lists use `inset-block: 0; right: 100%; width: var(--gap)` (or `inset-inline-end: 100%` for RTL safety).
- The pseudo-element must not overlap other interactive elements (e.g. a trailing button inside the link above).
- Not needed when items have no gap (gap simulated with padding on the link itself is already hit area).

## Verify
Slowly drag the cursor down the list: hover state must move item to item without dropping. Click in the gap: the link below must activate.
