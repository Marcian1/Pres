---
description: Build a Mendix module from a written spec with MDL scripts, verify it and run it
agent: agent
---

Build what the spec below describes in `DemoMxcli.mpr`.

Follow `.github/copilot-instructions.md`. Work in this order and stay in one change package `changes/<Round>/`:
1. Read the skills you need (`mdl-entities`, `write-microflows`, `write-nanoflows`, `create-page`, `overview-pages`, `manage-navigation`, `manage-security`) and `mendix-flow-author`.
2. Write `01_domain.mdl`, `02_flows.mdl`, `03_pages.mdl`, `04_security.mdl`. `check` each, then `exec`.
3. Describe what you created and tick the spec off item by item.
4. `mxcli lint -m <Module>`: report only new issues.
5. Start the app (skill `run-and-verify`), sign in, click through every flow and page, and test each role.
6. Final message: what works, what does not, flows touched with their check result, and anything you could not verify.

Spec:
${input:spec:Paste the spec here}
