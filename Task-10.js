let productInStock = true;
let passedQualityInspection = true;
let packagingCompleted = true;
let deliveryAddressVerified = true;
let isFragile = false;
let specialPackagingCompleted = false;
let dispatchStatus = "";

if (!productInStock) {
  dispatchStatus = "Dispatch failed: Product is out of stock.";
}
else if (!passedQualityInspection) {
  dispatchStatus = "Dispatch failed: Product did not pass quality inspection.";
}
else if (!packagingCompleted) {
  dispatchStatus = "Dispatch failed: Packaging is not completed.";
}
else if (!deliveryAddressVerified) {
  dispatchStatus = "Dispatch failed: Delivery address is not verified.";
}
else if (isFragile && !specialPackagingCompleted) {
  dispatchStatus = "Dispatch failed: Fragile product needs special packaging.";
}
else {
  dispatchStatus = "Dispatch confirmed.";
}

console.log("Dispatch status:", dispatchStatus);