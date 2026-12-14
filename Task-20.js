let freelancerAccountVerified = true;
let skillsMatchProject = true;
let freelancerRating = 4.5;
let activeProjects = 2;
let projectBudget = 50000;
let freelancerMinimumBudget = 40000;
let clientPaymentDepositedInEscrow = true;
let assignmentStatus = "";

if (!freelancerAccountVerified) {
  assignmentStatus = "Rejected: Freelancer account is not verified.";
}
else if (!skillsMatchProject) {
  assignmentStatus = "Rejected: Freelancer skills do not match the project requirements.";
}
else if (freelancerRating < 4.0) {
  assignmentStatus = "Rejected: Freelancer rating must be at least 4.0.";
}
else if (activeProjects >= 3) {
  assignmentStatus = "Rejected: Freelancer already has 3 or more active projects.";
}
else if (projectBudget < freelancerMinimumBudget) {
  assignmentStatus = "Rejected: Project budget does not meet the freelancer's minimum budget.";
}
else if (!clientPaymentDepositedInEscrow) {
  assignmentStatus = "Rejected: Client payment is not deposited in escrow.";
}
else {
  assignmentStatus = "Project assignment approved.";
}

console.log("Project assignment status:", assignmentStatus);