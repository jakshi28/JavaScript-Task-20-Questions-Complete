let materialType = "Cement";
let requiredQuantity = 100;
let availableQuantity = 500;
let supplierVerified = true;
let qualityCertificateApproved = true;
let deliveryVehicleAvailable = true;
let urgentDelivery = true;
let projectManagerApproved = true;

let unitPrice = 0;
let totalCost = 0;
let orderStatus = "";

if (materialType === "Cement") {
  unitPrice = 400;
}
else if (materialType === "Steel") {
  unitPrice = 700;
}
else if (materialType === "Sand") {
  unitPrice = 300;
}
else if (materialType === "Bricks") {
  unitPrice = 10;
}
else {
  orderStatus = "Invalid material type.";
}

if (orderStatus === "") {
  if (requiredQuantity <= 0) {
    orderStatus = "Invalid required quantity.";
  }
  else if (requiredQuantity > availableQuantity) {
    orderStatus = "Order rejected: Required quantity is not available.";
  }
  else if (!supplierVerified) {
    orderStatus = "Order rejected: Supplier is not verified.";
  }
  else if (!qualityCertificateApproved) {
    orderStatus = "Order rejected: Quality certificate is not approved.";
  }
  else if (!deliveryVehicleAvailable) {
    orderStatus = "Order rejected: Delivery vehicle is not available.";
  }
  else if (!projectManagerApproved) {
    orderStatus = "Order rejected: Project manager has not approved the order.";
  }
  else {
    totalCost = unitPrice * requiredQuantity;

    if (urgentDelivery) {
      totalCost = totalCost + (totalCost * 0.15);
    }

    orderStatus = "Construction material order approved.";
  }
}

console.log("Order status:", orderStatus);

if (orderStatus === "Construction material order approved.") {
  console.log("Total cost: Rs.", totalCost);
}