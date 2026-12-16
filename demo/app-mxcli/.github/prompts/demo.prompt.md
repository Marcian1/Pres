---
description: Live demo - build the Library module with mxcli, run the app and click through it in a visible browser, narrating every step
agent: agent
---

Build this in `DemoMxcli.mpr`, then show it working. Keep it short: no extra checks beyond what is listed.

PRESENTER MODE (an audience is watching your chat live, mixed developers and managers):
- Before EVERY step write one line: `▶ Step N/7: <what you are about to do, in plain words>` and one line `Why: <what it gives us>`.
- While something slow runs (app start, build, lint) write a plain one-line explanation BEFORE you start it, for example "Now Mendix compiles the model into a running app, this takes 1 to 2 minutes." Never go silent for a long tool call.
- After EVERY step write one line: `✓ <what happened>` (or `✗ <what went wrong, and what you do next>`).
- Plain language, no raw MDL or code pasted in chat (it pollutes the chat). The MDL lives ONLY in the script file: write it with the file-edit tool so the audience can expand the edit card or open the file; say "Script written: changes/Library/01_library.mdl (expand the edit card to read it)". Max 3 short lines per message.
- Keep tool output small: never print more than ~60 lines of a command. Pipe long output through `| head -60`. Prefer the skills over `mxcli syntax` dumps; do NOT run `mxcli syntax` for all topics, only the one you need. Write the script in ONE short file and do not repeat its content in chat.
- The model may not accept images: NEVER take screenshots (no screenshot tool, no vision). Use the Playwright page snapshot (text) only to read the page.
- In the browser, say what you click and what the audience should see ("Pressing Lend: the row should flip to No").

Spec:
Create a module Library. Persistent entity Book (Title string 200, Author string 100, Available boolean default true).
Microflow ACT_Book_Lend with a Book parameter, returning a boolean: if the book is not available, show the warning "This book is already lent out." and return false; otherwise set Available to false, commit, refresh in client and return true.
Nanoflow NF_Book_CanLend with a Book parameter, returning true when Available is true.
Pop-up page Book_NewEdit with Title, Author, Save and Cancel.
Page Book_Overview with a data grid (Title, Author, Available), a New book button, and a Lend button per row that runs ACT_Book_Lend.
Add Book_Overview to navigation. No security needed for this demo.

Steps, in this order:
1. Read skills `mdl-entities`, `write-microflows`, `write-nanoflows`, `create-page`, `manage-navigation` and `mendix-flow-author`.
2. Write ONE short script `changes/Library/01_library.mdl`, `check` it, `exec` it. SAFETY NET: if your response gets cut off, or you are stuck for more than a few minutes, say so in one line, copy the ready-made `changes/_fallback/01_library.mdl` to `changes/Library/01_library.mdl` and continue from here. Run `exec` a second time: it must write nothing.
3. `describe` the flows and check them (skill `mendix-flow-author`).
4. `mxcli lint -m Library`: report only new issues.
5. Start the app (skill `run-and-verify`).
6. Click through it with the Playwright browser tools, in the visible browser, one step at a time: open http://localhost:8087 (security is Off, no login needed), add the book "Dune" by "Frank Herbert", press Lend (the row changes to not available), press Lend again (the warning appears).
7. Final message: what works, what did not, flows touched with their check result. Leave everything uncommitted.
