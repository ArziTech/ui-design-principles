# Drag and drop

Goal: while dragging, other items move out of the way in real time; on drop the item settles into place; cancel reverts. Never react only after release.

## Don't use native HTML5 drag (`draggable`, `onDragStart`, `dataTransfer`) for this
The browser owns a "ghost" image, the real element doesn't follow the pointer, siblings can't animate, and it does nothing on touch. Use a pointer-based library.

## Stack choice: dnd-kit (`@dnd-kit/react`)
Used in `src/components/dashboard/PipelineBoard.tsx` (kanban, multiple columns). Installed: `@dnd-kit/react`, `@dnd-kit/helpers`, `@dnd-kit/abstract` (for `CollisionPriority`; import it explicitly, don't rely on it being transitive). Look up current docs via Context7 before changing the API usage; this API is young (0.x).

## Pattern (multiple containers)
- `DragDropProvider` wraps the board. Keep **local column state** (`Record<column, id[]>`) only while dragging; render from the store otherwise.
  - `onDragStart`: snapshot columns from the store into local state (and a ref).
  - `onDragOver`: `setCols(move(cols, event))` from `@dnd-kit/helpers`. This is what makes siblings shift live.
  - `onDragEnd`: if `event.canceled`, drop the local state (reverts). Otherwise read the final `group` and `index` from the source (`isSortable(source)`), commit **once** to the store, then clear local state.
- Cards: `useSortable({ id, index, group: column, type: 'item', accept: ['item'] })`.
- Columns: `useDroppable({ id, type: 'column', accept: ['item'], collisionPriority: CollisionPriority.Low })` so empty columns accept drops and items win collisions. Use `isDropTarget` for the highlight.
- Persist order, not just column: the store action takes `(id, column, beforeId)` and inserts at that position (`deal/place`), otherwise a within-column reorder snaps back after drop.

## Pitfalls found in practice
- **Read the final position from your own live state, not from `source.group`/`source.index`.** When the pointer is over a *column* (gap between cards, column header, empty area) instead of a card, `source.group` is not updated, so committing it made those drops snap back to the old column. In `onDragEnd` find the column that contains the id in the live columns (`statuses.find(s => live[s.id].includes(id))`) and use its index for `beforeId`.
- **Keep every drop area inside the viewport.** Equal-height columns that grow with their content (1000px+) force page scroll while dragging and make "drop at the bottom" hard. Cap the column (`max-h-[calc(100svh-16rem)]`) and scroll its card list (`overflow-y-auto`, `min-h-0`, `overscroll-contain`) so headers, gaps and empty areas are always reachable.
- Verify drops at all target kinds, not just "on top of a card": gap between cards, column header, empty area, in-column reorder, empty column.

## Details that matter
- **Prefer the whole card as the drag target** (no separate grip icon): a visible handle adds clutter and a second hit area to manage. dnd-kit's default `PointerSensor` does not start a drag from interactive children (`button`, `select`, `input`, `a`), so controls inside the card keep working. Consequently don't make the card's main text a `<button>` (it would block dragging from there): make the card itself the click/Enter target (`role="button"`, `tabIndex={0}`, `onClick` ignoring `select`, `onKeyDown` Enter) and use `cursor-grab active:cursor-grabbing`. Don't add `aria-label` to a card that contains other controls (it hides its content from screen readers).
- Use a separate handle (`handleRef` + `touch-none` + 44px hit area) only when most of the card is interactive (e.g. rich forms inside).
- Dragging state: lift (`shadow-lg`, ring, `z-10`), keep the card the same size.
- Keep a **non-drag alternative** (the existing "Pindah ke…" select) for accessibility and precise moves.
- Toast only on a real column change, not on an in-column reorder.
- Respect `prefers-reduced-motion` (global rule in `index.css`).

## Verify
Drag slowly across columns: siblings shift before release; empty column accepts a drop; Esc cancels and restores; reorder inside a column persists after drop; touch drag works (long-press); clicking the card (not the select) opens the form; drag from the title area works; the select still moves the deal.
