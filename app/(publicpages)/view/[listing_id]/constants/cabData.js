// cabData constants will be defined here
// constants/cabData.js
export const cabVehicles = [
  {
    id: 1,
    name: "Sedan",
    model: "Honda City, Maruti Ciaz",
    capacity: "4 passengers",
    luggage: "2 large bags",
    basePrice: 1500,
    features: ["AC", "Music System", "GPS"],
    image: "https://picsum.photos/300/200?random=30",
    description: "Comfortable sedan perfect for city rides and short trips",
  },
  {
    id: 2,
    name: "SUV", 
    model: "Mahindra XUV, Tata Safari",
    capacity: "6-7 passengers",
    luggage: "4 large bags",
    basePrice: 2300,
    features: ["AC", "Music System", "GPS", "Extra Space"],
    image: "https://picsum.photos/300/200?random=31",
    description: "Spacious SUV ideal for family trips and group travel",
  },
  {
    id: 3,
    name: "Luxury",
    model: "BMW 3 Series, Audi A4", 
    capacity: "4 passengers",
    luggage: "3 large bags",
    basePrice: 3000,
    features: ["AC", "Premium Interior", "GPS", "Chauffeur"],
    image: "https://picsum.photos/300/200?random=32",
    description: "Premium luxury vehicles for special occasions",
  },
];

export const cabFeatures = [
  {
    category: "Safety Features",
    items: [
      { name: "Verified Drivers", description: "Background checked and licensed drivers", icon: "✅" },
      { name: "GPS Tracking", description: "Real-time trip tracking for safety", icon: "📍" },
      { name: "Emergency Button", description: "24/7 emergency support access", icon: "🆘" },
      { name: "Insurance Coverage", description: "Comprehensive insurance for all trips", icon: "🛡️" },
    ],
  },
  {
    category: "Comfort Features", 
    items: [
      { name: "Air Conditioning", description: "Climate controlled comfortable rides", icon: "❄️" },
      { name: "Music System", description: "Entertainment system with Bluetooth", icon: "🎵" },
      { name: "Mobile Charging", description: "USB charging ports available", icon: "🔌" },
      { name: "Clean Vehicles", description: "Sanitized and well-maintained cars", icon: "✨" },
    ],
  },
];

export const popularRoutes = [
  { from: "Mumbai Airport", to: "Mumbai Central", price: 450, duration: "45 mins" },
  { from: "Delhi Airport", to: "Connaught Place", price: 520, duration: "50 mins" },
  { from: "Bangalore Airport", to: "MG Road", price: 380, duration: "40 mins" },
  { from: "Goa Airport", to: "Calangute Beach", price: 680, duration: "1 hour" },
];
