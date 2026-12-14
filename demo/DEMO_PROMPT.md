Create a module Library with module roles Librarian and Member.
Enumeration LoanStatus (Active, Returned).
Persistent entities: Book (Title string 200, Author string 100, Available boolean default true) and Loan (BorrowerName string 100, LoanDate date and time, DueDate date, Status LoanStatus default Active). Association Loan_Book from Loan to Book.
Microflow ACT_Loan_Save with a Loan parameter, returning a boolean: if the book of the loan is not available, show the warning "This book is already lent out." and return false; otherwise set Available of the book to false, set LoanDate to now and DueDate to 14 days later, commit both, close the page and return true.
Microflow ACT_Loan_Return with a Loan parameter: set Status to Returned, set Available of its book to true, commit both and refresh in client.
Nanoflow NF_Book_CanLend with a Book parameter, returning true when Available is true.
Pop-up page Loan_NewEdit with BorrowerName, a Book drop-down, Save and Cancel.
Page Book_Overview with a data grid (Title, Author, Available) and a New book button.
Page Loan_Overview with a data grid (BorrowerName, book Title, DueDate, Status), a New loan button, and a Return button per row that is only visible while the loan is Active.
Add both overviews to navigation.
Security: Librarian has full access to Book and Loan, may run all flows and open all pages. Member may only read books and open Book_Overview.
