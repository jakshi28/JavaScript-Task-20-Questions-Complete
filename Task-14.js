let cropType = "Rice";
let quantity = 100;
let cropGrade = "A";
let moistureLevel = 25;
let lowMarketDemand = false;

let basePricePerUnit = 0;
let finalAmount = 0;
let sellingStatus = "";

if (cropType === "Rice") {
  basePricePerUnit = 50;
}
else if (cropType === "Corn") {
  basePricePerUnit = 40;
}
else if (cropType === "Vegetables") {
  basePricePerUnit = 30;
}
else {
  sellingStatus = "Invalid crop type.";
}

if (sellingStatus === "") {
  if (quantity <= 0) {
    sellingStatus = "Invalid quantity.";
  }
  else if (cropGrade !== "A" && cropGrade !== "B" && cropGrade !== "C") {
    sellingStatus = "Invalid crop grade.";
  }
  else {
    finalAmount = basePricePerUnit * quantity;

    if (cropGrade === "A") {
      finalAmount = finalAmount + (finalAmount * 0.20);
    }
    else if (cropGrade === "C") {
      finalAmount = finalAmount - (finalAmount * 0.20);
    }

    if (moistureLevel >= 20) {
      finalAmount = finalAmount - (finalAmount * 0.10);
    }

    if (lowMarketDemand) {
      finalAmount = finalAmount - (finalAmount * 0.10);
    }

    sellingStatus = "Final selling amount calculated.";
  }
}

console.log("Selling status:", sellingStatus);

if (sellingStatus === "Final selling amount calculated.") {
  console.log("Final amount payable to farmer: Rs.", finalAmount);
}