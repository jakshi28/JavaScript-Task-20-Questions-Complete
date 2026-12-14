let signalColour = "Red";
let emergencyVehicleStatus = false;
let pedestrianCrossingStatus = true;
let trafficPoliceOverride = false;
let vehicleAction = "";

if (trafficPoliceOverride) {
  vehicleAction = "Follow the traffic police officer's instruction.";
}
else if (pedestrianCrossingStatus) {
  vehicleAction = "Stop for pedestrians crossing.";
}
else if (emergencyVehicleStatus) {
  vehicleAction = "Give priority and move aside for the emergency vehicle.";
}
else if (signalColour === "Red") {
  vehicleAction = "Stop.";
}
else if (signalColour === "Yellow") {
  vehicleAction = "Prepare to stop.";
}
else if (signalColour === "Green") {
  vehicleAction = "Move.";
}
else {
  vehicleAction = "Invalid signal colour.";
}

console.log("Vehicle action:", vehicleAction);