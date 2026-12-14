# DemoMxcli: navigation map for AI agents

Goal: find the right module, page or flow in 1-2 lookups. Keep this file small (it loads every session): new detail goes in `docs/app-map/`, only a one-line pointer here.

## 1. Domain in one paragraph
Demo app for the AI team presentation. It starts empty (blank 11.12.5 web app). The live demo builds a small **Library** module (books, loans) from one prompt. Nothing exists before that run.

## 2. Modules
Custom modules: `MyFirstModule` (template home page only), plus `Library` once the demo prompt has run. Everything else (Administration, Atlas_Core, Atlas_Web_Content, DataWidgets, FeedbackModule, NanoflowCommons) is Marketplace content: do not edit it.

## 3. Run it (fixed values, never change)
App http://localhost:8087, admin port 9097, database `demo_mxcli` on localhost:5432 (`postgres`/`postgres`, local dummy credentials), admin `MxAdmin` / `admin`. Start and verify recipe: skill `run-and-verify`.

## 4. How to look things up fast
```
mxcli -p DemoMxcli.mpr -c "list pages in Library"        # also: microflows | nanoflows | entities
mxcli -p DemoMxcli.mpr -c "describe microflow Library.ACT_Loan_Return"
mxcli -p DemoMxcli.mpr -c "describe navigation Responsive"
mxcli -p DemoMxcli.mpr -c "show project security"
mxcli syntax microflow                                    # real syntax, cheaper than reading a skill
```
- `mxcli search` and `callers`/`refs` rebuild the catalog and can be slow: prefer `list ... in <Module>`.

## 5. More detail (read when touching that topic)
- `docs/app-map/gotchas.md`: things that went wrong in this app.
- `docs/open-issues.md`: what is left to fix.
