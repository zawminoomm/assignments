// Bill Details
const unitsConsumed = 350;
const costPerUnit = 0.2;
const serviceCharge = 12.0;
const taxRate = 0.08;

// 1. Calculate Electricity Cost
const electricityCost = unitsConsumed * costPerUnit;

// 2. Calculate Subtotal
const subtotal = electricityCost + serviceCharge;

// 3. Calculate Tax
const taxAmount = subtotal * taxRate;

// 4. Calculate Final Bill
const finalBill = subtotal + taxAmount;

// Display the results rounded to 2 decimal places
console.log(`Electricity Cost: $${electricityCost.toFixed(2)}`);
console.log(`Service Charge: $${serviceCharge.toFixed(2)}`);
console.log(`Tax Amount: $${taxAmount.toFixed(2)}`);
console.log(`Final Bill: $${finalBill.toFixed(2)}`);
