let membershipPlan = "Quarterly";
let wantsPersonalTrainer = true;
let wantsLocker = false;
let paymentSuccessful = true;
let alreadyHasActiveMembership = false;
let membershipAmount = 0;
let membershipStatus = "";

if (membershipPlan === "Monthly") {
  membershipAmount = 3000;
}
else if (membershipPlan === "Quarterly") {
  membershipAmount = 8000;
}
else if (membershipPlan === "Annual") {
  membershipAmount = 25000;
}
else {
  membershipStatus = "Invalid membership plan.";
}

if (membershipStatus === "") {
  if (!paymentSuccessful) {
    membershipStatus = "Payment unsuccessful. Membership not processed.";
  }
  else {
    if (wantsPersonalTrainer) {
      membershipAmount = membershipAmount + 5000;
    }

    if (wantsLocker) {
      membershipAmount = membershipAmount + 1000;
    }

    if (alreadyHasActiveMembership) {
      membershipStatus = "Membership renewal successful.";
    }
    else {
      membershipStatus = "New membership successful.";
    }
  }
}

console.log("Status:", membershipStatus);

if (
  membershipStatus === "Membership renewal successful." ||
  membershipStatus === "New membership successful."
) {
  console.log("Final membership amount: Rs.", membershipAmount);
}