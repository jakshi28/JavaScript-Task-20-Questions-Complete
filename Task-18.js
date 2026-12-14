let walletActive = true;
let pinCorrect = true;
let incorrectPinAttempts = 1;
let transactionAmount = 30000;
let otpCorrect = true;
let walletBalance = 80000;
let dailyTransactionUsed = 20000;
let dailyTransactionLimit = 100000;
let transactionStatus = "";

if (!walletActive) {
  transactionStatus = "Transaction failed: Wallet is not active.";
}
else if (incorrectPinAttempts >= 3) {
  transactionStatus = "Wallet temporarily blocked after 3 incorrect PIN attempts.";
}
else if (!pinCorrect) {
  transactionStatus = "Transaction failed: PIN is incorrect.";
}
else if (transactionAmount <= 0) {
  transactionStatus = "Transaction failed: Invalid transaction amount.";
}
else if (transactionAmount > 50000 && !otpCorrect) {
  transactionStatus = "Transaction failed: OTP verification is required.";
}
else if (transactionAmount > walletBalance) {
  transactionStatus = "Transaction failed: Wallet has insufficient balance.";
}
else if (dailyTransactionUsed + transactionAmount > dailyTransactionLimit) {
  transactionStatus = "Transaction failed: Daily transaction limit exceeded.";
}
else {
  transactionStatus = "Transaction successful.";
}

console.log("Transaction status:", transactionStatus);