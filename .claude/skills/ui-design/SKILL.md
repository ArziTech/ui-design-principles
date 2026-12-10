---
name: ui-design
description: Use when building, changing, or reviewing any UI (components, pages, layouts, navigation, styling). Guides toward polished, non-generic interfaces that avoid common mistakes and follow established design and interaction principles.
---

# UI Design

Goal: ship interfaces that look intentional, not AI-generated; avoid known pitfalls; follow principles instead of guessing.

> Examples are written for React + Tailwind CSS 4 (+ shadcn / Base UI, dnd-kit). The rules themselves are framework-agnostic. File paths such as `src/...` and the phrase "this project" in the references point to the reference app on the `dev` branch of this repository; adapt them to your codebase.

## Workflow
1. Before writing UI, read the reference(s) below that match the element you are building.
2. Implement following the rules in those references. Use the project's own stack and component library.
3. Before finishing, run the checklist at the bottom and fix any violation.
4. Verify, don't assume: run the project's typecheck, lint and build; for Tailwind arbitrary variants/values, grep the built CSS to confirm the class was generated; check the behavior in a browser when it is interactive (hover, drag, animation).
5. If the project uses shadcn or another component library, customize the shared components once (press feedback, `shadow-raised`, 44px hit area, concentric radius) instead of repeating class strings at each use.
6. When using a library (animation, drag-and-drop, etc.), look up its current docs first and prefer small hooks over new dependencies unless the feature needs one.

## References
| Topic | File | Read when |
|---|---|---|
| Interaction hit areas | `references/interaction-hit-areas.md` | Nav lists, sidebars, menus, any list of links/buttons separated by `gap` |
| Tap target size | `references/tap-target-size.md` | Icon buttons, close/menu/toggle controls, any small clickable element |
| Navigation pointer intent | `references/navigation-pointer-intent.md` | Navbar dropdowns, submenus, hover cards, any hover-opened panel |
| Drag and drop | `references/drag-and-drop.md` | Kanban boards, sortable lists, any reorder/move-by-dragging |
| Radius and spacing | `references/radius-and-spacing.md` | Any card, panel, badge, input, button; setting padding/gap/margin/radius |
| Depth and surfaces | `references/depth-and-surfaces.md` | Cards, modals, menus, popovers, dark mode, shadows, layer hierarchy |
| Background patterns | `references/background-patterns.md` | Page/hero backgrounds, danger zones, unavailable or empty states, any texture/pattern |
| Color balance | `references/color-balance.md` | Choosing/using colors, accents, badges, charts, buttons |
| Microinteractions | `references/microinteractions.md` | Buttons, tabs, counters, cards, sorting, drag/drop, undo, any state change or transition |

## Common-mistakes checklist
- [ ] Lists of interactive items with `gap`: is the gap covered by the items' hit area? (no hover flicker, no dead clicks)
- [ ] Icon buttons: is the hit area at least 44×44px (icon stays small, padding grows)? Do adjacent targets not overlap?
- [ ] Every action button goes through the shared `Button` (variant + size) with press feedback, hover surface and 44px hit area, including text-only/inline actions (card header links, table headers, pagination, menu footers)? No bare `<button className="text-xs text-indigo-600">`.
- [ ] State changes (press, tabs, counters, sort, delete/undo): animated, snappy (<~300ms), interruptible, `tabular-nums` on changing numbers?
- [ ] Hover-revealed UI also on `:focus-visible`; `prefers-reduced-motion` honored; pointer-only effects gated to fine pointers?
- [ ] Drag and drop: siblings shift live, cancel reverts, order persists, touch + keyboard work, whole card draggable with interactive children still usable, non-drag alternative kept?
- [ ] After enlarging/changing a control: did layout height change? Are absolutely-positioned neighbours (badges) re-anchored?
- [ ] Changing numbers are tweened from numeric values (never from preformatted strings); list reorders animate (FLIP) instead of snapping?
- [ ] Nested rounded elements: inner radius = `max(0, outer − padding)`? Spacing only on the 4px scale (no arbitrary `[13px]`)?
- [ ] Depth: overlays use ambient + contact + edge-highlight shadows; dark surfaces step lighter per layer (base → primary → elevated → overlay)?
- [ ] Color: ~60% dominant / ~30% secondary / ~10% accent; one main accent, status colors only where meaningful?
- [ ] Hover-opened menus/submenus/cards: diagonal moves don't close or swap them (5-point safe zone + 50ms stop, no long delays), keyboard still works?
- [ ] Background patterns: cell size snaps to layout spacing, origin aligned to content edges, faded (not uniform), cleared around text, and used for meaning (status/danger/empty)?

(Add items here as new references are added.)
