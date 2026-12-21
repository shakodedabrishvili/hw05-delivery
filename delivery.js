// delivery.js - calculates delivery fee and determines if delivery is free based on order details
// Rules: Free delivery for members OR orders of $50 or more. Otherwise, $3 base fee plus $0.5 per km.

// data
const orderTotal = 25;
const distanceKm = 10;
const isMember = false;

// calculation
const baseFee = 3;
const perKmRate = 0.5;
let deliveryFee = baseFee + (distanceKm * perKmRate);

// decision
let isFreeDelivery = false;

if (isMember === true || orderTotal >= 50) {
  deliveryFee = 0;
  isFreeDelivery = true;
} else {
  isFreeDelivery = false;
}

// result
console.log(`Order total: $${orderTotal}, Distance: ${distanceKm}km, Member: ${isMember} -> Free delivery: ${isFreeDelivery}, Delivery fee: $${deliveryFee}.`);
