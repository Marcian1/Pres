---
name: mendix-flow-author
description: Use whenever creating or changing a Mendix microflow or nanoflow via mxcli/MDL. Gives the build recipe, the layout rules and the verification checklist.
---

# Authoring Mendix flows with mxcli

## Build
1. Read the real syntax first: `mxcli syntax microflow` (and `mxcli -p DemoMxcli.mpr -c "describe microflow M.F"` for examples in the project). Also read skill `write-microflows` / `write-nanoflows`.
2. Write the flow in an `.mdl` file with NO `@position` / `@anchor` / `@curve` / `@merge` / `@start`; the builder lays it out.
3. Prefer a FLAT chain of single guards (early `return`), no if/else + merge, no nested ifs. Move nested blocks or more than ~12 main-row activities into a sub-microflow with parameters. Keep loop bodies at 3-4 activities, else a sub-flow.
4. `mxcli check file.mdl -p DemoMxcli.mpr --references`, then `mxcli exec file.mdl -p DemoMxcli.mpr`.
5. To modify an existing flow do not splice with `alter`: `describe` it to a file, strip layout lines, add `drop microflow if exists M.F;` on top, edit, re-run (re-grant execute if told grants were removed).
6. A flow that commits an object shown in a grid needs `refresh` after the commit.

## Big-flow rule
A flow must be purely horizontal and never grow vertically. When it is too big (>~12 activities, or the layout stacks lanes downward), break it into small named sub-microflows called in a flat left-to-right chain. PURE EXTRACTION: do not change the logic, the order, the error handling, the return values or the side effects. Run the feature in the app before and after.

## Verify (every flow, every time)
- `mxcli -p DemoMxcli.mpr -c "describe microflow M.F with handles"`: one y for the main line, equal x steps, branch lanes one lane below, no end event left of or above its predecessor, nothing within ~120px of another activity, no merge-return line crossing an activity.
- If it fails: restructure, do not nudge coordinates. If numbers cannot judge it, say so.
- Nanoflows: `describe nanoflow` has no `with handles`; read `mxcli bson dump -p DemoMxcli.mpr --type nanoflow --object M.F`.
- Run the feature in the running app and click through it.

## End of work
List every flow touched and the result of the check in the final message.
