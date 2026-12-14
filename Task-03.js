let parkingHours = 5;
let isTicketLost = false;
let isAreaFull = false;
let parkingFee = 0;
let parkingStatus = "";

if (isAreaFull) {
  parkingStatus = "Entry not allowed: Parking area is full.";
}
else if (parkingHours <= 0) {
  parkingStatus = "Invalid parking hours.";
}
else if (isTicketLost) {
  parkingFee = 1000;
  parkingStatus = "Ticket lost: Fine charged.";
}
else if (parkingHours <= 1) {
  parkingFee = 100;
  parkingStatus = "Parking fee calculated.";
}
else if (parkingHours <= 3) {
  parkingFee = 100 + ((parkingHours - 1) * 50);
  parkingStatus = "Parking fee calculated.";
}
else {
  parkingFee = 100 + (2 * 50) + ((parkingHours - 3) * 30);
  parkingStatus = "Parking fee calculated.";
}

console.log("Status:", parkingStatus);
console.log("Parking fee: Rs.", parkingFee);