let candidateAge = 28;
let hasCompletedDegree = true;
let yearsOfExperience = 3;
let technicalTestScore = 80;
let communicationScore = 75;
let interviewCompleted = true;
let hrApproved = true;
let selectionStatus = "";

if (candidateAge < 21 || candidateAge > 35) {
  selectionStatus = "Rejected: Candidate must be between 21 and 35 years old.";
}
else if (!hasCompletedDegree) {
  selectionStatus = "Rejected: Candidate must have completed a degree.";
}
else if (yearsOfExperience < 2) {
  selectionStatus = "Rejected: At least 2 years of experience is required.";
}
else if (technicalTestScore < 70) {
  selectionStatus = "Rejected: Technical test score must be at least 70.";
}
else if (communicationScore < 60) {
  selectionStatus = "Rejected: Communication score must be at least 60.";
}
else if (!interviewCompleted) {
  selectionStatus = "Rejected: Candidate must complete the interview.";
}
else if (!hrApproved) {
  selectionStatus = "Rejected: HR approval is required.";
}
else {
  selectionStatus = "Selected: Candidate meets all requirements.";
}

console.log("Selection status:", selectionStatus);