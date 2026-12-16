---
name: run-and-verify
description: Use when starting this Mendix app locally, signing in, creating test data, or verifying a change by clicking through it. Fixed ports, database and logins for DemoMxcli.
---

# Run and verify DemoMxcli locally

Fixed values. Never pick other ports. If a port is busy, stop the stale process holding it.

| Item | Value |
|---|---|
| App URL | http://localhost:8087 |
| App port / admin port | 8087 / 9097 |
| Database | Mendix built-in database (HSQLDB), no database server; data in `deployment/data/database/` |
| Admin login | `MxAdmin` / `admin` (set on first start through the admin password setting below) |
| JDK | 21 |

## Start
1. Is it already running? `netstat -ano | findstr :8087`.
2. Start (`--db-type hsqldb` is required: without it mxcli looks for PostgreSQL):
```
mxcli run --local --detach -p DemoMxcli.mpr --app-port 8087 --admin-port 9097 --db-type hsqldb --runtime-setting AdminPassword=admin
```
Add `--serve-port <free port>` if 6543 is taken. Log: `.mxcli/run.log`.
3. After a model change restart the app: stop it (`mxcli run stop -p DemoMxcli.mpr`) and start again with the full command above. Do not apply changes while `--watch` is running.

## Sign in and test data
- Security is Off in the blank app: no login needed, just open the app. Never ask the user to log in or to prepare data.
- Security is Off until the model says otherwise. When roles exist: sign in as `MxAdmin`, create one local test user per module role through the UI (password `Test1234`), then test each role.
- Create master data through the UI as the user would; reuse data that already exists.

## Verify
- In a live demo use the Playwright browser tools (MCP server `playwright`, VS Code `.vscode/mcp.json`): they drive a VISIBLE browser so the audience watches. NEVER take screenshots (a small model rejects images with a 400 error): read the page with text snapshots. One action at a time, say one line before each step, no helper scripts, no retry loops: if something fails, look at the page, then fix the cause.
- Click through the feature in the browser: the happy path, the error/warning path, and what each role may or may not see.
- Compare what you see with the request line by line. Say plainly what works, what does not, and what you could not check.
- `mxcli run --page-check` prints a text verdict for each page (title, errors, console errors); cheaper than reading screenshots.
- Leave all changes uncommitted.
