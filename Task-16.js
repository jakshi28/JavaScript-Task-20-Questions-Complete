let faultType = "Transformer";
let affectedCustomers = 2500;
let hospitalAffected = true;
let backupPowerAvailable = true;
let technicianAvailable = true;
let actionPlan = "";

if (faultType !== "Transformer" && faultType !== "Cable" && faultType !== "Meter") {
  actionPlan = "Invalid fault type.";
}
else if (hospitalAffected) {
  actionPlan = "Highest priority: Restore power immediately to the affected hospital.";

  if (backupPowerAvailable) {
    actionPlan = actionPlan + " Provide temporary backup supply.";
  }

  if (faultType === "Transformer") {
    actionPlan = actionPlan + " Dispatch a specialist technician.";
  }
  else if (faultType === "Cable") {
    actionPlan = actionPlan + " Dispatch a repair team.";
  }
}
else if (faultType === "Transformer") {
  if (technicianAvailable) {
    actionPlan = "Dispatch a specialist technician to repair the transformer.";
  }
  else {
    actionPlan = "No technician is available. Create a maintenance request.";
  }
}
else if (faultType === "Cable") {
  actionPlan = "Dispatch a repair team to fix the cable fault.";
}
else if (faultType === "Meter") {
  if (technicianAvailable) {
    actionPlan = "Dispatch a technician to inspect and repair the meter.";
  }
  else {
    actionPlan = "No technician is available. Create a maintenance request.";
  }
}

if (actionPlan !== "Invalid fault type." && backupPowerAvailable && !hospitalAffected) {
  actionPlan = actionPlan + " Temporary backup power is available.";
}

if (affectedCustomers < 0) {
  actionPlan = "Invalid number of affected customers.";
}

console.log("Affected customers:", affectedCustomers);
console.log("Action plan:", actionPlan);