let ticketCategory = "Gold";
let customerAge = 25;
let ticketQuantity = 4;
let availableTickets = 10;
let ticketPrice = 0;
let purchaseStatus = "";
let finalAmount = 0;

if (ticketCategory === "Silver") {
  ticketPrice = 2000;
}
else if (ticketCategory === "Gold") {
  ticketPrice = 5000;
}
else if (ticketCategory === "Platinum") {
  ticketPrice = 10000;
}
else if (ticketCategory === "VIP") {
  ticketPrice = 15000;
}
else {
  purchaseStatus = "Invalid ticket category.";
}

if (purchaseStatus === "") {
  if (availableTickets <= 0) {
    purchaseStatus = "Tickets are not available.";
  }
  else if (ticketQuantity < 1 || ticketQuantity > 5) {
    purchaseStatus = "A customer can purchase a maximum of 5 tickets.";
  }
  else if (ticketQuantity > availableTickets) {
    purchaseStatus = "Requested tickets are not available.";
  }
  else if (ticketCategory === "VIP" && customerAge < 18) {
    purchaseStatus = "Rejected: VIP ticket customers must be at least 18 years old.";
  }
  else {
    finalAmount = ticketPrice * ticketQuantity;

    if (ticketQuantity >= 3) {
      finalAmount = finalAmount - (finalAmount * 0.05);
    }

    purchaseStatus = "Ticket purchase successful.";
  }
}

console.log("Purchase status:", purchaseStatus);

if (purchaseStatus === "Ticket purchase successful.") {
  console.log("Final amount: Rs.", finalAmount);
}