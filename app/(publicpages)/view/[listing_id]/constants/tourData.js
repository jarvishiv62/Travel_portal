// tourData constants will be defined here

// constants/tourData.js
export const defaultItinerary = [
  {
    day: 1,
    title: "Arrival & Leisure",
    description: "Arrive at your destination and check into your hotel. Spend the rest of the day at leisure.",
    activities: ["Airport pickup and transfer to hotel", "Check-in at hotel", "Evening free for leisure"],
    meals: "Dinner",
    accommodation: "4-star hotel",
  },
  {
    day: 2, 
    title: "City Tour",
    description: "Explore the city's most famous landmarks and hidden gems with our expert local guide.",
    activities: ["Breakfast at hotel", "Full-day city tour", "Visit historical landmarks", "Cultural show"],
    meals: "Breakfast, Lunch, Dinner",
    accommodation: "4-star hotel",
  },
];

export const packageInclusions = [
  "Accommodation for 2 nights in a 4-star hotel",
  "Daily breakfast, lunch, and dinner as per itinerary", 
  "All transfers and sightseeing in a private air-conditioned vehicle",
  "Professional English-speaking tour guide",
  "Entrance fees to all monuments and attractions",
];

export const packageExclusions = [
  "Airfare and airport taxes",
  "Visa fees and travel insurance", 
  "Personal expenses such as laundry, telephone calls, etc.",
  "Any meals not mentioned in the inclusions",
  "Tips and gratuities",
];
