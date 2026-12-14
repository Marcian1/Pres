---
name: mendix-tooling-lessons
description: Use when working with mxcli/MDL, Mendix flows, builds or shell scripts on Windows, and when recording a new non-obvious lesson. Holds the collected gotchas and the rules for capturing new ones.
---

# Tooling lessons and how to capture new ones

Add every new tool-wide lesson as ONE line under "Lessons" below. App-specific ones go in `docs/app-map/`.

## Lessons
- Generate files via a script file or the editor, never `node -e "..."` in a shell: backticks and `$` get eaten and silently corrupt the result.
- `create or modify microflow` on an existing flow splices in place (layout unknown). Put `drop microflow if exists X;` before `create` for a fresh clean layout. In ONE script, drop + create keeps the old loop size: drop in one exec, create in a second.
- A script starting `mdl 1;` is strict. A `describe`d flow re-applied without it can change multi-line message texts.
- `mxcli check` does NOT catch everything mxbuild does: start the app and read `.mxcli/run.log` for CE errors.
- After a model change restart the app. Applying changes while `--watch` is up can leave the hot-reloaded app broken (`NoClassDefFoundError`).
- `retrieve ... first` after `sort by` gives a single object; early `return` guards give flat, readable flows.
- A microflow `change ... commit` without `refresh` leaves an open grid stale; `mx check` and lint do not catch it.
- One merged MDL script runs in statement order: a recreated flow BEFORE any page that references it (MDL-ORDER01).
- Expressions: `find()` (not indexOf) returns the index; `millisecondsBetween` is not Integer (wrap in `round(...)`); constants are `@Module.CONST_X`, not `$CONST_X`.
- Page `Visible:` expressions cannot follow an association (CE0117): put the widget in a data view on the association.
- Data grid 2 needs `Selection: Single` with `itemSelectionMethod: 'rowClick'`. Write pluggable widgets by their full id when the short keyword is rejected.
- `CREATE OR MODIFY PAGE` keeps a pluggable widget property the new script no longer sets (CE0463): set it explicitly.
- Domain model layout: new entities land on a default grid (lint MPR020). Use `alter entity X set position (x, y)` to place them.
- Nanoflow layout cannot be checked with `describe`: use `mxcli bson dump --type nanoflow`.
- Slow `mxcli run` start with "Resolving N managed Java dependency": `mxcli sync-java-deps -p DemoMxcli.mpr --check`.
- `mxcli new` downloads a Linux `mxcli` (115 MB) into the project root; it is not needed on Windows and is gitignored.

## Capture learnings
- When you hit a non-obvious quirk or a wrong assumption, record it before finishing: tool-wide -> a line above; app-specific -> `docs/app-map/` plus a pointer line in `APP_MAP.md`.
- Only things mxcli cannot answer itself. One or two lines each. Update or remove an entry that turns out wrong.
