let units = 55;
let totalBill = 0;
let billStatus = "";

if (units <= 0) {
  billStatus = "Invalid usage";
}
else if (units <= 10) {
  totalBill = units * 20;
  billStatus = "Valid usage";
}
else if (units <= 20) {
  totalBill = (10 * 20) + ((units - 10) * 30);
  billStatus = "Valid usage";
}
else if (units <= 40) {
  totalBill = (10 * 20) + (10 * 30) + ((units - 20) * 40);
  billStatus = "Valid usage";
}
else {
  totalBill = (10 * 20) + (10 * 30) + (20 * 40) + ((units - 40) * 50);
  billStatus = "Valid usage";
}

console.log("Status:", billStatus);
console.log("Total water bill: Rs.", totalBill);