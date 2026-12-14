let vehicleAge = 6;
let hadPreviousAccident = false;
let eligibleForNoClaimBonus = true;
let requiredDocumentsExpired = false;
let basePremium = 0;
let finalPremium = 0;
let renewalStatus = "";

if (requiredDocumentsExpired) {
  renewalStatus = "Renewal rejected: Required documents have expired.";
}
else if (vehicleAge < 0) {
  renewalStatus = "Invalid vehicle age.";
}
else if (vehicleAge < 5) {
  basePremium = 10000;
  renewalStatus = "Renewal accepted.";
}
else if (vehicleAge <= 10) {
  basePremium = 15000;
  renewalStatus = "Renewal accepted.";
}
else {
  basePremium = 20000;
  renewalStatus = "Renewal accepted.";
}

if (renewalStatus === "Renewal accepted.") {
  finalPremium = basePremium;

  if (hadPreviousAccident) {
    finalPremium = finalPremium + (basePremium * 0.15);
  }

  if (eligibleForNoClaimBonus) {
    finalPremium = finalPremium - (finalPremium * 0.10);
  }
}

console.log("Renewal status:", renewalStatus);

if (renewalStatus === "Renewal accepted.") {
  console.log("Final premium: Rs.", finalPremium);
}