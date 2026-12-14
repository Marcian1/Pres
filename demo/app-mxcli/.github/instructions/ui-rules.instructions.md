---
applyTo: "**/*.mdl,**/*.scss,**/*.css"
---
# UI rules for pages, pop-ups and domain models

## Pop-ups
- Never a double scroll (a scroll bar inside the pop-up's own scroll): no fixed `PopupHeight`, no scrolling inner containers. Long text is plain wrapped read-only text (`white-space: pre-wrap; overflow-wrap: anywhere`), not a text area with its own scroll.
- Check in the running app with JS: exactly one element inside `.modal-dialog` may have `overflow-y` auto/scroll with `scrollHeight > clientHeight` (the `.region-content`).
- Data views that hold input and label widgets use `FormOrientation: Vertical` and sit inside a `layoutgrid` row/column.

## Finishing checklist (before saying "done")
- On/off settings use a switch, not a checkbox.
- Lists of items are aligned rows: name on the left, value and actions on the right.
- Status messages get their own line, coloured by success or error.
- One primary button per page or pop-up; the other buttons are outlined or secondary.
- Look at a screenshot of each changed screen and fix wrapping and alignment.
- Domain models: leave enough space between entities to read every association name in full.

Simplest UI wins. No complex UX design unless asked.
