# Maia run of the mxcli vs Concord task

## Setup
1. In Studio Pro 11.15.0, create a new blank web app (for example `C:\Users\DELL\Mendix\MxcliVsConcord\app-maia`).
2. Sign in to Studio Pro. Maia needs an internet connection.
3. Open Maia and paste the prompt below. Note the start time.

## Prompt
Create a module Bench with module roles Agent and Viewer.
Enumerations: Priority (Low, Medium, High) and Status (Open, Closed).
Persistent entities: Category (Name, string 100) and Ticket (Title string 200, Description unlimited string,
Priority, Status default Open, CreatedOn date and time). Association Ticket_Category from Ticket to Category.
Microflow ACT_Ticket_Close with a Ticket parameter, returning a boolean: if the ticket is already closed, show the
warning "This ticket is already closed." and return false; otherwise set Status to Closed, commit, refresh in client
and return true.
Nanoflow NF_Ticket_HasTitle with a Ticket parameter, returning true when Title is not empty.
Pop-up page Ticket_NewEdit with Title, Description, Priority, Status, Save and Cancel.
Page Ticket_Overview with a data grid (Title, Priority, Status), a New ticket button, and Edit and Close buttons per row.
Add the overview to navigation.
Security: Agent has full access to Ticket and Category, may run both flows and open both pages.
Viewer may only read, and may only open the overview.

## Score it
| Check | Result |
|---|---|
| Number of prompts, including repairs | 1 (no repair prompts given) |
| Minutes from first prompt to working app | Under 6 for Maia to finish; list refresh still broken |
| Mistakes you or Maia had to repair | Manual "Update security" click (done). Not repaired: no nanoflow, list not refreshed after Close |
| Nanoflow created? | No, created as a microflow, and Maia said so |
| Errors in Studio Pro after the last prompt | 1 (CE0066); 0 after Update security, confirmed with mx check |
| Create, close and "already closed" warning work in the running app? | Yes, but the row shows "Open" until the page is reloaded |
| Association points from Ticket to Category? | Yes |
| Access rules correct? | Yes in the model; app security is Off, so not tried by signing in |

Not comparable with the other two runs: the amount of text the AI read (Maia does not show it).
