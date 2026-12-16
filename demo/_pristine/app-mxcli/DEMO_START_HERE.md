# Live demo: mxcli + GitHub Copilot (about 6 minutes)

Prerequisites: VS Code with GitHub Copilot (signed in), mxcli on PATH, Mendix 11.12.5, Node (for the Playwright browser). No database server: the app uses the built-in Mendix database (HSQLDB).

## Run it
1. Unzip to a short path (for example `C:\Demo`: very deep folders break the unzip), then double-click **`START_DEMO.cmd`**. It checks VS Code, mxcli and Node, and opens VS Code on the right folder.
   By hand: File > Open Folder, and pick the folder that **directly contains** `DemoMxcli.mpr` and `.github`.
2. Trust the folder when VS Code asks. Check you are signed in to GitHub Copilot.
3. Start the `playwright` server: open `.vscode/mcp.json` and click **Start** above "playwright". Do this before the audience arrives, the first start downloads it.
4. Open Copilot Chat (Ctrl+Alt+I), choose **Agent**, type `/demo`, pick it from the list, press Enter.
5. Watch: it builds the same Library app as the Maia demo, then a browser opens by itself and Copilot checks the result in it.

## /demo does nothing, or is not in the list
- **Wrong folder open** (the usual cause): the Explorer must show `DemoMxcli.mpr` at the top level. If you see a folder inside a folder, open the inner one, or use `START_DEMO.cmd`.
- **Not signed in to Copilot**: the chat shows a sign-in box instead of an answer.
- **Folder not trusted** (Restricted Mode at the top): click Manage, then Trust.
- **Not in Agent mode**: change the mode under the chat box.
- Still nothing: open `PASTE_THIS_PROMPT.md`, copy everything, paste it in the chat. It is the same prompt.

## What the audience should see, in order
1. Copilot reads 6 skills (one line each).
2. ONE script `changes/Library/01_library.mdl`: entity Book, microflow ACT_Book_Lend, nanoflow NF_Book_CanLend, two pages, navigation. check, exec, exec again (the second run must finish without errors).
3. describe + check of the flows (main line horizontal), lint of module Library (0 errors, a few warnings).
4. App start (first start 1-3 minutes: say what mxbuild does meanwhile).
5. Browser: open the app, menu Books, New book, "Dune" / "Frank Herbert", Save, Lend (Available becomes No), Lend again (warning "This book is already lent out.").
6. Final message: a table with the three browser checks (PASS or FAIL) and the flows with their check result. Nothing committed.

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
