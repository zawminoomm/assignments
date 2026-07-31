// Ticket prices
const ADULT_PRICE = 12.0;
const CHILD_PRICE = 8.0;
const SNACK_PRICE = 5.5;

// Booking quantities
const adultTickets = 3;
const childTickets = 2;
const snackCombos = 3;

// 1. Calculate the initial total cost
const ticketTotal =
  adultTickets * ADULT_PRICE +
  childTickets * CHILD_PRICE +
  snackCombos * SNACK_PRICE;

// 2. Apply a 15% group discount
const discountRate = 0.15;
const discountAmount = ticketTotal * discountRate;
const subtotal = ticketTotal - discountAmount;

// 3. Add a 5% tax after the discount
const taxRate = 0.05;
const taxAmount = subtotal * taxRate;

// 4. Calculate the final payable amount
const finalCost = subtotal + taxAmount;

// Display the results rounded to 2 decimal places
console.log(`Ticket Total: $${ticketTotal.toFixed(2)}`);
console.log(`Discount Amount: $${discountAmount.toFixed(2)}`);
console.log(`Tax Amount: $${taxAmount.toFixed(2)}`);
console.log(`Final Cost: $${finalCost.toFixed(2)}`);
