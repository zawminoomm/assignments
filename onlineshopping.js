// Product Prices
const tshirtPrice = 18.0;
const shoesPrice = 45.0;
const bagPrice = 30.0;
const watchPrice = 60.0;

// Additional Charges & Discounts
const discountRate = 0.2;
const deliveryFee = 5.0;

// 1. Calculate Subtotal
const subtotal = tshirtPrice + shoesPrice + bagPrice + watchPrice;

// 2. Calculate Discount Amount
const discountAmount = subtotal * discountRate;
const discountedSubtotal = subtotal - discountAmount;

// 3. Calculate Final Amount
const finalAmount = discountedSubtotal + deliveryFee;

// Display the results rounded to 2 decimal places
console.log(`Subtotal: $${subtotal.toFixed(2)}`);
console.log(`Discount (20%): -$${discountAmount.toFixed(2)}`);
console.log(`Delivery Fee: $${deliveryFee.toFixed(2)}`);
console.log(`Final Amount: $${finalAmount.toFixed(2)}`);
