let schoolAdmissionActive = true;
let pickupWithinServiceArea = true;
let selectedRouteAvailable = true;
let busSeatAvailable = true;
let monthlyTransportFeePaid = true;
let pickupPointAssigned = true;
let registrationStatus = "";

if (!schoolAdmissionActive) {
  registrationStatus = "Rejected: The student's school admission is not active.";
}
else if (!pickupWithinServiceArea) {
  registrationStatus = "Rejected: The pickup location is outside the service area.";
}
else if (!selectedRouteAvailable) {
  registrationStatus = "Rejected: The selected route is not available.";
}
else if (!busSeatAvailable) {
  registrationStatus = "Rejected: No bus seat is available.";
}
else if (!monthlyTransportFeePaid) {
  registrationStatus = "Rejected: The monthly transport fee has not been paid.";
}
else if (!pickupPointAssigned) {
  registrationStatus = "Rejected: A pickup point has not been assigned.";
}
else {
  registrationStatus = "Transport registration confirmed.";
}

console.log("Transport registration status:", registrationStatus);