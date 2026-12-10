# Radius and spacing: concentric corners + 4-point scale

Two identical components can look sloppy or precise. The difference is usually mismatched corner radii and arbitrary spacing numbers.

## 1. Concentric border radius
When a rounded element sits inside a rounded container with padding, inner and outer curves must share a center:

```
inner_radius = max(0, outer_radius - padding)
```
Example: outer `24px`, padding `16px` → inner `8px`.

```css
.card { --r: 24px; --p: 16px; border-radius: var(--r); padding: var(--p); }
.card > .inner { border-radius: max(0px, calc(var(--r) - var(--p))); }
```
Tailwind 4: `rounded-3xl p-4` outer (24px/16px) → inner `rounded-lg` (8px). For arbitrary pairs: `style={{ borderRadius: 'max(0px, calc(var(--r) - var(--p)))' }}`.

Rules:
- Apply it to cards-in-cards, badges/buttons/images/inputs inside a padded card, avatar-in-pill, and segmented controls (e.g. `Tabs`: container `rounded-lg` + `p-0.5` → pill `rounded-md`).
- Don't copy the outer radius to the inner element when padding is small: the inner corner looks too round and leaves a thick gap at the corners.
- If `padding ≥ outer_radius` the formula gives 0 and the curves no longer visually relate. Then the inner radius is a free choice: keep it consistent with sibling components (e.g. the same small radius used for inputs) rather than 0 or the outer value.
- Nested more than twice: apply the formula level by level.

## 2. 4-point spacing system
Use multiples of 4px for padding, margin, gap, and sizes: `4, 8, 12, 16, 20, 24, 32, 40, 48…`. No `13px`, `19px`, `27px`.

- Tailwind's default scale is already 4px-based (`1` = 4px, `2` = 8px, `3` = 12px, `4` = 16px…). Stay on the scale classes. Arbitrary values (`p-[13px]`, `gap-[18px]`, `mt-[7px]`) are the smell; half steps (`0.5` = 2px, `1.5` = 6px, `2.5` = 10px) are acceptable only for fine optical details (icon button padding, badge padding).
- Plain CSS: define tokens once, e.g. `--space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px; --space-5: 20px; --space-6: 24px;` and use them everywhere.
- Spacing hierarchy: tighter inside a group, looser between groups (e.g. 8 within, 24 between sections).
- Exceptions that aren't "random": the 44px tap target (`tap-target-size.md`) and sizes derived from `outer - padding`.

### Applied in this project
- Menus: container `rounded-xl p-2` (12 − 8) → items `rounded` (4px). Command palette: `rounded-2xl p-2` → input and rows `rounded-lg` (8px).
- Switch knob travel uses `translate-x-5` (20px) from `left-0.5` instead of `left-[22px]`.

## Don'ts
- Same radius on parent and child regardless of padding.
- One-off pixel values to "nudge" something into place; fix the layout or pick the nearest scale step.
- Mixing several radius families on one screen without a reason (pick a small scale, e.g. 8 / 12 / 16 / 24).

## Verify
Pick every nested rounded element: does `inner ≈ outer − padding`? Grep the diff for `\[\d+px\]` and inline pixel values that aren't multiples of 4.
