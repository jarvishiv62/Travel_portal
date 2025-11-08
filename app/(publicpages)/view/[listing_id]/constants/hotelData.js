// hotelData constants will be defined here
// constants/hotelData.js
export const defaultRoomTypes = [
  {
    id: 1,
    name: "Deluxe Ocean View",
    size: "45 sq m",
    capacity: "2 Adults", 
    basePrice: 4500,
    originalPrice: 6000,
    features: ["Ocean View", "King Bed", "Balcony", "Mini Bar", "Free WiFi"],
    image: "https://picsum.photos/400/300?random=20",
    available: 3,
  },
  {
    id: 2,
    name: "Premium Suite",
    size: "65 sq m", 
    capacity: "4 Adults",
    basePrice: 6500,
    originalPrice: 8500,
    features: ["Ocean View", "Separate Living Area", "Jacuzzi", "Butler Service", "Complimentary Spa"],
    image: "https://picsum.photos/400/300?random=21",
    available: 1,
  },
];

export const hotelFacilities = [
  {
    category: "Dining",
    items: [
      { name: "Ocean Breeze Restaurant", description: "Multi-cuisine restaurant with ocean view", icon: "🍽️" },
      { name: "Sunset Bar", description: "Rooftop bar with cocktails and light snacks", icon: "🍸" },
      { name: "Room Service", description: "24/7 in-room dining service", icon: "🛎️" },
    ],
  },
  {
    category: "Recreation",
    items: [
      { name: "Swimming Pool", description: "Olympic-size infinity pool", icon: "🏊‍♂️" },
      { name: "Spa & Wellness", description: "Full-service spa with traditional treatments", icon: "💆‍♀️" },
      { name: "Fitness Center", description: "24/7 modern fitness facility", icon: "🏋️‍♂️" },
    ],
  },
];

