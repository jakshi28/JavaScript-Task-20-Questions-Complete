let hasValidTicket = true;
let passportVerified = true;
let flightType = "International";
let baggageWeight = 34;
let containsProhibitedItems = false;
let beforeCheckInDeadline = true;

let baggageLimit = 0;
let extraCharge = 0;
let baggageStatus = "";

if (!hasValidTicket) {
  baggageStatus = "Check-in rejected: Passenger does not have a valid ticket.";
}
else if (!passportVerified) {
  baggageStatus = "Check-in rejected: Passport verification is incomplete.";
}
else if (!beforeCheckInDeadline) {
  baggageStatus = "Check-in rejected: Check-in deadline has passed.";
}
else if (containsProhibitedItems) {
  baggageStatus = "Baggage rejected: It contains prohibited items.";
}
else if (baggageWeight < 0) {
  baggageStatus = "Invalid baggage weight.";
}
else if (flightType === "Domestic") {
  baggageLimit = 20;
}
else if (flightType === "International") {
  baggageLimit = 30;
}
else {
  baggageStatus = "Invalid flight type.";
}

if (baggageStatus === "" && baggageWeight > baggageLimit) {
  let extraKilograms = Math.ceil(baggageWeight - baggageLimit);
  extraCharge = extraKilograms * 1000;
  baggageStatus = "Baggage check-in accepted with extra charge.";
}
else if (baggageStatus === "") {
  baggageStatus = "Baggage check-in accepted.";
}

console.log("Baggage status:", baggageStatus);
console.log("Extra charge: Rs.", extraCharge);