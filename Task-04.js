let packageWeight = 7;
let isInternational = false;
let containsRestrictedItem = false;
let courierCharge = 0;
let deliveryStatus = "";

if (packageWeight <= 0) {
  deliveryStatus = "Invalid package weight.";
}
else if (containsRestrictedItem) {
  deliveryStatus = "Delivery rejected: Package contains a restricted item.";
}
else if (packageWeight <= 1) {
  courierCharge = 200;
  deliveryStatus = "Delivery accepted.";
}
else if (packageWeight <= 5) {
  courierCharge = 500;
  deliveryStatus = "Delivery accepted.";
}
else if (packageWeight <= 10) {
  courierCharge = 1000;
  deliveryStatus = "Delivery accepted.";
}
else {
  courierCharge = 1500;
  deliveryStatus = "Delivery accepted.";
}

if (deliveryStatus === "Delivery accepted." && isInternational) {
  courierCharge = courierCharge + 2000;
}

console.log("Status:", deliveryStatus);
console.log("Final courier charge: Rs.", courierCharge);