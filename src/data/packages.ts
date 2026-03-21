export interface UmrahPackage {
  id: string;
  name: string;
  price: number;
  duration: string;
  hotel: string;
  transport: string;
  services: string[];
  featured?: boolean;
  tag?: string;
}

export const packages: UmrahPackage[] = [
  {
    id: "economy",
    name: "Economy Umrah",
    price: 180000,
    duration: "7 Days / 6 Nights",
    hotel: "3-Star Hotel (500m from Haram)",
    transport: "Shared Bus Transfers",
    services: ["Visa Processing", "Airport Transfers", "Guided Ziyarat", "Breakfast Included", "24/7 Support"],
  },
  {
    id: "standard",
    name: "Standard Umrah",
    price: 250000,
    duration: "10 Days / 9 Nights",
    hotel: "4-Star Hotel (200m from Haram)",
    transport: "Private AC Bus",
    services: ["Visa Processing", "Airport Transfers", "Full Ziyarat Tours", "Half Board Meals", "24/7 Support", "Travel Insurance"],
    featured: true,
    tag: "Most Popular",
  },
  {
    id: "vip",
    name: "VIP Umrah",
    price: 450000,
    duration: "12 Days / 11 Nights",
    hotel: "5-Star Hotel (Haram View)",
    transport: "Private Luxury Vehicle",
    services: ["Visa Processing", "VIP Airport Lounge", "Private Ziyarat", "Full Board Meals", "24/7 Personal Assistant", "Travel Insurance", "Laundry Service"],
    tag: "Premium",
  },
  {
    id: "ramadan",
    name: "Ramadan Umrah",
    price: 320000,
    duration: "14 Days / 13 Nights",
    hotel: "4-Star Hotel (Near Haram)",
    transport: "Private AC Bus",
    services: ["Visa Processing", "Airport Transfers", "Iftar & Suhoor", "Full Ziyarat", "24/7 Support", "Travel Insurance", "Special Ramadan Programs"],
    tag: "Limited",
  },
];
