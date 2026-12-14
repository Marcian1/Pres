---
name: run-and-verify
description: Use when starting this Mendix app locally, signing in, creating test data, or verifying a change by clicking through it. Fixed ports, database flags and logins for DemoMxcli.
---

# Run and verify DemoMxcli locally

Fixed values. Never pick other ports. If a port is busy, stop the stale process holding it.

| Item | Value |
|---|---|
| App URL | http://localhost:8087 |
| App port / admin port | 8087 / 9097 |
| Database | PostgreSQL localhost:5432, db `demo_mxcli`, user `postgres`, password `postgres` (local dummy credentials) |
| Admin login | `MxAdmin` / `admin` (set on first start through the admin password setting below) |
| JDK | 21 |

## Start
1. Is it already running? `netstat -ano | findstr :8087`.
2. Create the database once (`mxcli --ensure-db` needs psql on PATH, which it is not): `$env:PGPASSWORD="postgres"; & "C:\Program Files\PostgreSQL\18\bin\psql.exe" -h localhost -U postgres -c "create database demo_mxcli"` ("already exists" is fine).
3. Start (the flags `--db-*` are required, the app does not carry its own database):
```
mxcli run --local --detach -p DemoMxcli.mpr --app-port 8087 --admin-port 9097 --db-type postgresql --db-host localhost:5432 --db-name demo_mxcli --db-user postgres --db-password postgres --runtime-setting AdminPassword=admin
```
Add `--serve-port <free port>` if 6543 is taken. Log: `.mxcli/run.log`.
4. After a model change restart the app: stop it (`mxcli run stop -p DemoMxcli.mpr`) and start again with the full command above. Do not apply changes while `--watch` is running.

## Sign in and test data
- Sign in yourself, never ask the user to log in or to prepare data. Login page `/login.html`, sign out `/login.html?action=signout`.
- Security is Off until the model says otherwise. When roles exist: sign in as `MxAdmin`, create one local test user per module role through the UI (password `Test1234`), then test each role.
- Create master data through the UI as the user would; reuse data that already exists.

## Verify
- Click through the feature in the browser: the happy path, the error/warning path, and what each role may or may not see.
- Compare what you see with the request line by line. Say plainly what works, what does not, and what you could not check.
- `mxcli run --page-check` prints a text verdict for each page (title, errors, console errors); cheaper than reading screenshots.
- Leave all changes uncommitted.
