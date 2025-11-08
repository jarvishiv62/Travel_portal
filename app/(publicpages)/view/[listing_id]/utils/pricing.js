// Pricing utility functions will be implemented here

// utils/pricing.js
export const calculateCabPrice = (basePrice, tripType) => {
  const multiplier = tripType === "round-trip" ? 1.8 : tripType === "hourly" ? 1.2 : 1;
  return Math.floor(basePrice * multiplier);
};

export const calculateHotelPrice = (basePrice, nights = 1, guests = 1) => {
  const guestMultiplier = guests > 2 ? 1 + (guests - 2) * 0.3 : 1;
  return Math.floor(basePrice * nights * guestMultiplier);
};

export const calculateTourPrice = (basePrice, participants = 1) => {
  const groupDiscount = participants > 4 ? 0.9 : participants > 2 ? 0.95 : 1;
  return Math.floor(basePrice * participants * groupDiscount);
};

export const formatCurrency = (amount) => {
  return `₹${amount.toLocaleString()}`;
};
