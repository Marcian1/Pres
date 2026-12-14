# DemoMxcli: instructions for GitHub Copilot

Mendix 11.12.5 app (`DemoMxcli.mpr`) edited as text with **mxcli** (MDL scripts), not in Studio Pro.
Read the navigation map first when a request touches the app (module, page, flow, run/login):

[APP_MAP.md](../APP_MAP.md)

Reference material, load only what the task needs:
- `AGENTS.md`: full mxcli command and MDL reference.
- `.github/skills/<name>/SKILL.md`: syntax guides (microflows, pages, security, ...). Read the matching one BEFORE writing MDL.
- `.github/instructions/*.instructions.md`: rules that attach automatically to `.mdl` files and styles.
- `.github/prompts/*.prompt.md`: reusable tasks, run from chat with `/name`.
- `.github/agents/flow-reviewer.agent.md`: read-only reviewer for flows.
- `docs/app-map/`: app-specific findings, one file per topic. `docs/open-issues.md`: what is left to fix.

## How to work (always)
1. `mxcli` is on PATH (not `./mxcli`). Always pass `-p DemoMxcli.mpr`.
2. Look things up with mxcli instead of guessing: `mxcli -p DemoMxcli.mpr -c "list entities in <Module>"`, `describe ...`, `mxcli syntax <topic>`.
3. Write MDL in a file under `changes/<Round>/` (see Change packages), starting with `mdl 1;`. Put `drop ... if exists X;` before every `create` so the script can be re-run.
4. `mxcli check <file> -p DemoMxcli.mpr --references`, then `mxcli exec <file> -p DemoMxcli.mpr`. Run the script twice: the second run must write nothing.
5. Run the app and click through the feature (see skill `run-and-verify`). Do NOT write or run automated test suites unless asked.
6. Before saying "done": `mxcli lint -p DemoMxcli.mpr -m <Module>` and report only NEW issues of the module you touched (security, navigation, naming). Never dump a whole-project lint.
7. Final message lists every flow you touched with its check result, and what you could not verify.

## Print only what you need (token saving)
- Big output but only a part needed (`describe`, logs, long files): save it to a file, search it, read that part.
- Small output, or all of it needed (e.g. before rebuilding a flow from `describe`): read it whole. Never rebuild from a partial view.
- `lint`, logs, `git`: show errors / new issues / last lines only. `psql`: named columns and `LIMIT`.

## Flows must be simple and human-readable (non-negotiable)
Use skill `mendix-flow-author` for every microflow or nanoflow you create or change.
- No hand placement: never write `@position`, `@anchor`, `@curve`, `@merge`, `@start`. The mxcli builder lays the flow out.
- No `alter microflow` splices. To change a flow: `describe` it, strip layout lines, put `drop microflow if exists` on top, edit, re-run.
- Prefer a flat chain of single guards with early `return`. No if/else + merge, no nested ifs.
- A flow reads purely HORIZONTALLY. More than about 12 activities, or a layout that stacks downward: split into small named sub-microflows called left to right. That is a pure extraction: same inputs, outputs, side effects, error handling and order.
- A `change` that commits an object shown in a grid needs `refresh` so the grid is not stale. `mxcli check` and lint do not catch that.
- Use a nanoflow only when it is asked for or needs no server round trip. If you create a microflow where a nanoflow was asked, say so.

## UI rules
Apply to every page and domain model you create or change; details in `.github/instructions/ui-rules.instructions.md`.
- On/off settings are a switch, not a checkbox. One primary button per page; the others outlined or secondary.
- Pop-ups never get a double scroll. No fixed `PopupHeight`.
- Simplest UI wins. No complex UX design unless asked.

## Change packages
Each round of model changes goes in ONE new folder `changes/<Round>/` with ordered scripts `01_domain.mdl`, `02_flows.mdl`, `03_pages.mdl`, `04_security.mdl`. Fixes in the same round go into that folder. Never edit a folder the user already applied; the next round gets a new folder. A folder is self-contained.

## Git
Never `git commit` or `git push` on your own. Leave changes uncommitted for review. Commit only when the user says so.

## Impact before changing shared elements
Before renaming, deleting or changing a shared entity, attribute, microflow, page or enumeration: run `mxcli refs` or `impact` and tell the user what it touches.

## Capture learnings
When you hit a non-obvious quirk or a wrong assumption, record it before finishing:
- mxcli / Mendix / Windows tool-wide: one line in `.github/skills/mendix-tooling-lessons/SKILL.md`.
- This app only: a new file in `docs/app-map/` plus a one-line pointer in `APP_MAP.md` (that file loads every time, keep it small).
- Only things mxcli cannot answer itself; never copy entities or flows into the notes.

## Presenter mode (live demos)
When a prompt says PRESENTER MODE, narrate: `▶ Step N/M` + `Why:` before each step, a plain-language line before any slow command, and `✓`/`✗` after. Plain words, at most 3 short lines per message, no raw MDL pasted in chat: the MDL is only written to the script file (the edit card in chat is expandable).
