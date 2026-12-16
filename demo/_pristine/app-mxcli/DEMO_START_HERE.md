# Live demo: mxcli + GitHub Copilot (about 6 minutes)

Prerequisites: VS Code with GitHub Copilot (signed in), mxcli on PATH, Mendix 11.12.5, Node (for the Playwright browser). No database server: the app uses the built-in Mendix database (HSQLDB).

## Run it
1. Unzip, open this folder in VS Code. Trust the workspace. Start the `playwright` MCP server when VS Code offers it (`.vscode/mcp.json`).
2. Open Copilot Chat in **Agent** mode, type `/demo` (or paste the text of `.github/prompts/demo.prompt.md`) and send.
3. Watch: a Chromium window opens by itself and Copilot clicks through the app.

## What the audience should see, in order
1. Copilot reads 6 skills (one line each).
2. ONE script `changes/Library/01_library.mdl`: entity Book, microflow ACT_Book_Lend, nanoflow NF_Book_CanLend, two pages, navigation. check, exec, exec again (second run writes nothing).
3. describe + check of the flows (main line horizontal), lint of module Library (0 errors, a few warnings).
4. App start (first start 1-3 minutes: say what mxbuild does meanwhile).
5. Browser: open the app, menu Books, New book, "Dune" / "Frank Herbert", Save, Lend (Available becomes No), Lend again (warning "This book is already lent out.").
6. Final message: what works, what not, flows with check result. Nothing committed.

## Presenter mode: the prompt makes Copilot announce every step (▶ Step N/7, Why, ✓ result) and explain slow waits in plain words, so the chat is the talk track. Real run (2026-12-09): about 5 min, 6-8 AI credits, 1-2 recovered browser steps. Expect the same shape, not the same wording.

## If something goes wrong
- Port 8087 busy: stop the old run (`mxcli run stop -p DemoMxcli.mpr`), do not move the app.
- Browser step fails: say "it looks at the page and retries"; it recovers by itself.
- Out of time: show `changes/Library/01_library.mdl` and the open app instead.
- Reset for the next audience: unzip again.

## Showing the MDL without cluttering the chat
Copilot writes the MDL only into `changes/Library/01_library.mdl`. In VS Code the chat shows that as a folded edit card: click it to expand. Better for the room: open `changes/Library/01_library.mdl` in a split editor on the right before you start; it fills in live while the chat narrates.

## Small automatic model (Auto cannot be changed)
If Copilot auto-selects a small model (for example "MAI Code 2 Flash") it can stop with "the response hit the length limit" and take 15+ minutes. The prompt therefore has a SAFETY NET: it tells Copilot to fall back to the ready-made, verified script `changes/_fallback/01_library.mdl`. If you are stuck on stage yourself: Undo, new chat, run `/demo` again, or copy that file to `changes/Library/01_library.mdl` and tell Copilot "continue with step 2".
