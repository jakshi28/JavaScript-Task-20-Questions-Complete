let vehicleType = "Car";
let engineProblem = true;
let sparePartsRequired = true;
let hasValidWarranty = false;
let serviceCost = 0;
let serviceStatus = "";

if (vehicleType === "Car") {
  serviceCost = 5000;
}
else if (vehicleType === "Bike") {
  serviceCost = 2000;
}
else if (vehicleType === "Van") {
  serviceCost = 7000;
}
else {
  serviceStatus = "Invalid vehicle type.";
}

if (serviceStatus === "") {
  if (hasValidWarranty) {
    serviceStatus = "Eligible repair charges waived under valid warranty.";
  }
  else {
    if (engineProblem) {
      serviceCost = serviceCost + 3000;
    }

    if (sparePartsRequired) {
      serviceCost = serviceCost + 2000;
    }

    serviceStatus = "Service cost calculated.";
  }
}

console.log("Status:", serviceStatus);
console.log("Final service cost: Rs.", serviceCost);