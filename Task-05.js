let numberOfPeople = 8;
let reservationTime = 19;
let isTableAvailable = true;
let openingHour = 10;
let closingHour = 22;
let tableType = "";
let reservationStatus = "";

if (numberOfPeople <= 0) {
  reservationStatus = "Invalid number of people.";
}
else if (reservationTime < openingHour || reservationTime >= closingHour) {
  reservationStatus = "Reservation time is outside working hours.";
}
else if (!isTableAvailable) {
  reservationStatus = "Selected table is not available.";
}
else if (numberOfPeople >= 1 && numberOfPeople <= 2) {
  tableType = "Small table";
  reservationStatus = "Reservation confirmed.";
}
else if (numberOfPeople >= 3 && numberOfPeople <= 5) {
  tableType = "Medium table";
  reservationStatus = "Reservation confirmed.";
}
else if (numberOfPeople >= 6 && numberOfPeople <= 10) {
  tableType = "Large table";
  reservationStatus = "Reservation confirmed.";
}
else {
  tableType = "Group reservation";
  reservationStatus = "Reservation confirmed.";
}

console.log("Reservation status:", reservationStatus);

if (reservationStatus === "Reservation confirmed.") {
  console.log("Table type:", tableType);
}