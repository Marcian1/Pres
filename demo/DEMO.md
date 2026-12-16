# Live demos: mxcli + Copilot, and Maia

Two apps, both a blank Mendix **11.12.5** web app, same start state, same prompt (`DEMO_PROMPT.md`).

| App folder | Used for | App port | Admin port | Database |
|---|---|---|---|---|
| `app-mxcli` | mxcli + GitHub Copilot (VS Code agent mode) | 8087 | 9097 | Built-in (HSQLDB) |
| `app-maia` | Maia in Studio Pro 11.12.5 (Maia, or Maia with AWS Bedrock) | 8088 | 9098 | Built-in (HSQLDB) |

## Why two apps, not one
Both tools would write the same module into the same model, so the second run would collide with the first (or start from a finished app). Two identical blank apps give both runs the same starting line, and you can show the results side by side. Maia with Bedrock is a Studio Pro setting, not an app property, so `app-maia` serves both Maia variants: run one, press the reset (below), run the other.

## Reset between rehearsals and the real thing
`_pristine/` holds a copy of each blank app. From this folder:
```powershell
powershell -ExecutionPolicy Bypass -File .\reset-demo.ps1 -App mxcli   # or maia, or both
```
It stops the app and restores the folder; the built-in database lives inside it, so it is reset too. Close Studio Pro / VS Code windows on the app first.

## Demo 1: after the mxcli slides (VS Code + Copilot)
Prep (5 min, before the talk): open `app-mxcli` in VS Code, Copilot Chat in **Agent** mode, pick your strongest model. Check that Chat > "Configure" lists the instructions, the skills and the agent. Check `mxcli --version` works in the VS Code terminal. Studio Pro is NOT needed.

What to show, in this order (about 8 minutes):
1. **The setup** (1 min): `.github/copilot-instructions.md`, then `instructions/`, `skills/`, `prompts/`, `agents/`, `APP_MAP.md`. One sentence: "this is the same set-up as our Atlas Light project, in Copilot's file names".
2. **The prompt** (30 s): paste `DEMO_PROMPT.md` into chat. Or run `/build-from-spec` and paste it as the spec: same prompt, plus the workflow (script, check, exec, lint, run, click through).
3. **While it runs** (3-5 min): point at the `changes/<Round>/*.mdl` files appearing, `mxcli check` output, the flows with no hand placement.
4. **The result**: the running app at http://localhost:8087 (`MxAdmin` / `admin`): create a book, lend it, lend it again (warning), return it (row refreshes). Then open the model in Studio Pro 11.12.5 for the audience: it opens as normal.
5. Optional: `/verify-flows` on the three flows.

Where the Copilot setup is the point: the agent reads the instructions and skills itself, runs `mxcli` in the terminal, and ends with a list of flows and checks.

## Demo 2: after the Maia slides (Studio Pro 11.12.5)
Prep: open `app-maia/DemoMaia.mpr` in Studio Pro 11.12.5, sign in, open Maia (Maia Make / Maia chat) and check it is connected. For the Bedrock run, select the Bedrock configuration first. Press Run once beforehand so the first build is warm.

1. Paste `DEMO_PROMPT.md` into Maia. Note the start time.
2. Show what Maia builds in the domain model, microflows and pages; do the manual steps it asks for (for example Update security).
3. Run it (F5, http://localhost:8088): same click-through as demo 1.
4. Score both runs with the table in `../maia-test.md` (prompts, minutes, repairs, nanoflow created?, errors, warning works, row refresh, access rules).

## What to watch for (known weak spots from the earlier comparison)
- NF_Book_CanLend: is it really a **nanoflow**? (Maia created a microflow last time and said so.)
- The Return button: does the grid refresh without a page reload?
- ACT_Loan_Save: the warning text exact, return false, nothing committed.
- Member sees only Book_Overview and cannot edit.
- Time from prompt to working app; number of repair prompts.

## If the demo prompt is too long for the slot
Use the earlier Bench prompt in `../maia-test.md`: it is shorter and lets you compare live with the slide results. The Library prompt is the same shape (2 enumerations/entities, 2 flows + 1 nanoflow, 3 pages, security) but a new domain, so nobody has seen the answer.

## Files
- `app-mxcli/`: Copilot setup in `.github/` (instructions, skills, prompts, agent), `APP_MAP.md`, `docs/`, `AGENTS.md` + `.ai-context/` (mxcli's own generated reference), `.vscode/settings.json`.
- `app-maia/`: plain blank app, no AI files.
- `DEMO_PROMPT.md`: the one prompt.

---
## Update 2026-12-09: the simple live demo (use this one)
- The long Library prompt (`DEMO_PROMPT.md`) took 30 min / 26 AI credits. Do NOT use it live.
- Live demo = `/demo` prompt (`.github/prompts/demo.prompt.md`): one entity, one lend flow, one nanoflow, two pages, then a visible browser click-through. Measured: 6 min, 8 credits.
- Packaged as `DemoMxcli-demo.zip` (blank 11.12.5 app + Copilot setup + Playwright MCP + `DEMO_START_HERE.md` with the expected results). Unzip, open in VS Code, run `/demo`.
- Known: security is Off in the blank app, so no login. Not yet checked: VS Code Chat itself (only Copilot CLI was tested), and the Maia app in Studio Pro.
- Maia demo: `DemoMaia-demo.zip` (blank 11.12.5 app, ports 8088/9098, HSQLDB, plus `DEMO_START_HERE.md` with the paste prompt, expected results and weak spots). Not tested in Studio Pro.

## Update 2026-12-16 (mxcli demo: "/demo does nothing")
- Cause reproduced in VS Code 1.136: the old zip held a folder inside a folder; with the outer one open `/demo` does not exist. `DemoMxcli-demo.zip` now has the app files at the top level, plus `START_DEMO.cmd` (checks tools, opens the right folder) and `PASTE_THIS_PROMPT.md` (same prompt, for pasting). Keep that file in sync with `.github/prompts/demo.prompt.md`.
- Also: light theme in `.vscode/settings.json`, an invalid `\s` escape fixed there, and the browser check is a required step with a PASS/FAIL table.
- Checked: `/demo` is listed from the new zip; the fallback script builds and runs; the three browser checks pass through the Playwright MCP server. Not checked: a full signed-in Copilot run of the new prompt in VS Code.
- Build the zip from `_pristine/app-mxcli`: `tar -a -cf` with the files themselves, not the folder.
