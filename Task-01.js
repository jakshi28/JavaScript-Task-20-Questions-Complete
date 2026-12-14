let age = 10;
let baseFare = 500;
let travelDate = "2026-12-20";
let availableSeats = 4;
let ticketPrice = 0;
let bookingStatus = "";

let selectedDate = new Date(travelDate + "T00:00:00");
let today = new Date();
today.setHours(0, 0, 0, 0);

if (isNaN(selectedDate.getTime())) {
  bookingStatus = "Rejected: Please enter a valid travel date.";
}
else if (selectedDate < today) {
  bookingStatus = "Rejected: Travel date cannot be in the past.";
}
else if (availableSeats <= 0) {
  bookingStatus = "Rejected: No seats available on the selected train.";
}
else if (age < 5) {
  ticketPrice = 0;
  bookingStatus = "Booked: Passenger travels free.";
}
else if (age >= 5 && age <= 12) {
  ticketPrice = baseFare / 2;
  bookingStatus = "Booked: Passenger pays half fare.";
}
else {
  ticketPrice = baseFare;
  bookingStatus = "Booked: Passenger pays full fare.";
}

console.log("Booking status:", bookingStatus);
console.log("Ticket price:", ticketPrice);