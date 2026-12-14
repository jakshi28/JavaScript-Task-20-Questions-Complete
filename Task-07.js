let membershipType = "Basic";
let membershipActive = true;
let booksBorrowed = 1;
let hasOverdueBooks = false;
let requestedBookAvailable = true;
let maximumBooks = 0;
let issueStatus = "";

if (membershipType === "Basic") {
  maximumBooks = 2;
}
else if (membershipType === "Premium") {
  maximumBooks = 5;
}
else if (membershipType === "Gold") {
  maximumBooks = 10;
}
else {
  issueStatus = "Invalid membership type.";
}

if (issueStatus === "") {
  if (!membershipActive) {
    issueStatus = "Book cannot be issued: Membership is not active.";
  }
  else if (booksBorrowed >= maximumBooks) {
    issueStatus = "Book cannot be issued: Borrowing limit reached.";
  }
  else if (hasOverdueBooks) {
    issueStatus = "Book cannot be issued: Please return overdue books.";
  }
  else if (!requestedBookAvailable) {
    issueStatus = "Book cannot be issued: Requested book is unavailable.";
  }
  else {
    issueStatus = "Book can be issued.";
  }
}

console.log("Issue status:", issueStatus);