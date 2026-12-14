---
applyTo: "**/*.mdl"
---
# Rules for MDL scripts

- Start every script with `mdl 1;` and end every statement with `;`.
- Read the real syntax first: `mxcli syntax microflow`, `mxcli syntax page`, ... and the matching skill in `.github/skills/`.
- Re-runnable: `drop microflow if exists M.F;` before `create microflow`. `alter ... insert` is not re-runnable (duplicates): precede with `drop`.
- Put a recreated (drop + create) flow BEFORE any page that references it (MDL-ORDER01).
- Microflow variables start with `$`. Single quotes in strings are doubled (`'it''s'`). Constants are `@Module.CONST_X`.
- Associations: `retrieve` over an association, never a database retrieve with a join-like XPath when the association is enough.
- NO layout annotations in new flows: `@position`, `@anchor`, `@curve`, `@merge`, `@start`.
- Flat guards with early `return`; no nested ifs; >12 main-row activities goes into a sub-microflow.
- Validate with `mxcli check <file> -p DemoMxcli.mpr --references` before `exec`. `check` does not catch everything mxbuild does: start the app to see CE errors in `.mxcli/run.log`.
- After `exec`, re-describe what you created and compare it with the request, item by item.
