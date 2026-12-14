# Live demo: Maia in Studio Pro 11.12.5 (about 8 minutes)

Same spec as the mxcli demo, so the two tools can be compared. Maia has no `/demo` command and no narration control: you paste the prompt and talk it through yourself.

## Before the audience arrives
1. Unzip, open `DemoMaia.mpr` in Studio Pro 11.12.5 and sign in.
2. Open Maia (chat panel) and check it is connected. For the AWS Bedrock variant select the Bedrock configuration first, otherwise leave the default.
3. The app is set to http://localhost:8088 (admin 9098), HSQLDB, so no database is needed. Security is Off, no login.
4. Press Run once now so the first build is warm, then stop it. Do this on a spare copy if you want the unzip to stay pristine.

## The prompt (paste into the Maia chat)
```
Create a module Library. Persistent entity Book (Title string 200, Author string 100, Available boolean default true).
Microflow ACT_Book_Lend with a Book parameter, returning a boolean: if the book is not available, show the warning "This book is already lent out." and return false; otherwise set Available to false, commit, refresh in client and return true.
Nanoflow NF_Book_CanLend with a Book parameter, returning true when Available is true.
Pop-up page Book_NewEdit with Title, Author, Save and Cancel.
Page Book_Overview with a data grid (Title, Author, Available), a New book button, and a Lend button per row that runs ACT_Book_Lend.
Add Book_Overview to navigation. No security needed for this demo.
```

## While Maia works (nothing to type, talk over it)
Show the domain model filling, then the two flows, then the pages. Point out what Maia asks you to confirm or do by hand (accept the proposal, add to navigation if it only suggests it).

## Expected result (what to compare)
- Module Library, entity Book (3 attributes, Available default true).
- Microflow ACT_Book_Lend: returns Boolean, warning "This book is already lent out." when not available, otherwise sets Available false, commits, refreshes, returns true.
- NF_Book_CanLend: check it is really a **nanoflow**. Earlier Maia tests created a microflow instead, so this is the likely miss.
- Pages Book_NewEdit (pop-up) and Book_Overview (grid, New book, Lend per row), and a navigation item.

## Click-through (press Run, open http://localhost:8088)
Books, New book, "Dune" / "Frank Herbert", Save. Lend: the row flips to No. Lend again: the warning appears.

## Likely weak spots and what to say
- Needs a follow-up prompt ("make NF_Book_CanLend a nanoflow", "add the page to navigation"): count the prompts, it is part of the comparison.
- Wrong widget or button not wired to ACT_Book_Lend: fix it by hand and say so.
- Maia is slow or unavailable: fall back to showing the screenshots of the earlier test run.

## Score it (same table as the slides)
Prompts needed, minutes, repairs by hand, nanoflow really a nanoflow?, errors, warning works, row refresh. mxcli reference: 1 prompt, about 6 minutes, 8 AI credits, 2 flows checked, 0 lint errors.

## Reset
Unzip again. Not tested in Studio Pro by the author: expect surprises and keep the fallback ready.
