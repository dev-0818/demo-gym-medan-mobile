// ─── Seed Data for Onyx Gym Web Interface ───

export interface Promo {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

export interface ClassSession {
  id: string;
  name: string;
  instructor: string;
  time: string;
  duration: string;
  intensity: number; // 1-5
  spots: number;
  day: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
}

export interface Trainer {
  name: string;
  specialty: string;
  experience: string;
  bio: string;
  nextSession: string;
  phone: string;
  stats: {
    clients: number;
    sessions: number;
    rating: number;
  };
}

export interface CheckInRecord {
  id: string;
  date: string;
  time: string;
  type: string;
}

export interface OrderRecord {
  id: string;
  date: string;
  items: string[];
  total: number;
  status: string;
}

export interface UserProfile {
  name: string;
  email: string;
  memberSince: string;
  membership: string;
  tier: string;
  status: "ACTIVE" | "EXPIRED";
  renewalDate: string;
  emergencyContact: {
    name: string;
    phone: string;
    relation: string;
  };
}

export const promos: Promo[] = [
  {
    id: "p1",
    title: "LIMITLESS",
    subtitle: "New year. New limits to break.",
    image: "https://picsum.photos/seed/gym1/800/400",
  },
  {
    id: "p2",
    title: "FORGE YOUR BODY",
    subtitle: "Elite training programs now open.",
    image: "https://picsum.photos/seed/gym2/800/400",
  },
  {
    id: "p3",
    title: "ZERO EXCUSES",
    subtitle: "24/7 access. No boundaries.",
    image: "https://picsum.photos/seed/gym3/800/400",
  },
];

export const weekDays = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

export const classes: ClassSession[] = [
  { id: "c1", name: "Metabolic Burn", instructor: "Alex Voss", time: "06:00", duration: "45min", intensity: 5, spots: 4, day: "MON" },
  { id: "c2", name: "Sculpt & Tone", instructor: "Mira Chen", time: "07:30", duration: "50min", intensity: 3, spots: 8, day: "MON" },
  { id: "c3", name: "Iron Flow", instructor: "James Kato", time: "09:00", duration: "60min", intensity: 4, spots: 2, day: "MON" },
  { id: "c4", name: "Shadow Boxing", instructor: "Dara Singh", time: "12:00", duration: "45min", intensity: 5, spots: 6, day: "MON" },
  { id: "c5", name: "Core Fusion", instructor: "Mira Chen", time: "17:00", duration: "30min", intensity: 2, spots: 12, day: "MON" },
  { id: "c6", name: "Power Lift", instructor: "Alex Voss", time: "06:30", duration: "60min", intensity: 5, spots: 3, day: "TUE" },
  { id: "c7", name: "Zen Stretch", instructor: "Yuki Tanaka", time: "08:00", duration: "45min", intensity: 1, spots: 15, day: "TUE" },
  { id: "c8", name: "HIIT Circuit", instructor: "Dara Singh", time: "12:00", duration: "30min", intensity: 5, spots: 5, day: "TUE" },
  { id: "c9", name: "Glute Lab", instructor: "Mira Chen", time: "16:00", duration: "45min", intensity: 3, spots: 10, day: "WED" },
  { id: "c10", name: "Beast Mode", instructor: "Alex Voss", time: "06:00", duration: "60min", intensity: 5, spots: 2, day: "WED" },
  { id: "c11", name: "Pilates Core", instructor: "Yuki Tanaka", time: "09:00", duration: "50min", intensity: 2, spots: 8, day: "THU" },
  { id: "c12", name: "Sprint Intervals", instructor: "Dara Singh", time: "07:00", duration: "30min", intensity: 4, spots: 6, day: "THU" },
  { id: "c13", name: "Full Body Blast", instructor: "James Kato", time: "10:00", duration: "45min", intensity: 4, spots: 4, day: "FRI" },
  { id: "c14", name: "Mobility Flow", instructor: "Yuki Tanaka", time: "08:00", duration: "40min", intensity: 1, spots: 20, day: "FRI" },
  { id: "c15", name: "Weekend Warrior", instructor: "Alex Voss", time: "09:00", duration: "60min", intensity: 5, spots: 6, day: "SAT" },
  { id: "c16", name: "Recovery Yoga", instructor: "Yuki Tanaka", time: "10:30", duration: "60min", intensity: 1, spots: 12, day: "SUN" },
];

export const products: Product[] = [
  { id: "pr1", name: "Onyx Whey Isolate", price: 59, category: "Supplement", image: "https://picsum.photos/seed/whey/400/400", description: "Premium whey isolate, 30 servings" },
  { id: "pr2", name: "BCAA Recovery", price: 39, category: "Supplement", image: "https://picsum.photos/seed/bcaa/400/400", description: "Branch chain amino acids, tropical" },
  { id: "pr3", name: "Pre-Workout X", price: 45, category: "Supplement", image: "https://picsum.photos/seed/prework/400/400", description: "High-stim pre-workout formula" },
  { id: "pr4", name: "Creatine Mono", price: 29, category: "Supplement", image: "https://picsum.photos/seed/creatine/400/400", description: "Pure creatine monohydrate 500g" },
  { id: "pr5", name: "Lifting Gloves", price: 35, category: "Gear", image: "https://picsum.photos/seed/gloves/400/400", description: "Premium leather grip gloves" },
  { id: "pr6", name: "Resistance Bands", price: 25, category: "Gear", image: "https://picsum.photos/seed/bands/400/400", description: "Set of 5, progressive resistance" },
  { id: "pr7", name: "Gym Towel Elite", price: 19, category: "Gear", image: "https://picsum.photos/seed/towel/400/400", description: "Quick-dry microfiber, black" },
  { id: "pr8", name: "Shaker Bottle", price: 15, category: "Gear", image: "https://picsum.photos/seed/shaker/400/400", description: "700ml leak-proof shaker" },
];

export const trainer: Trainer = {
  name: "Alex Voss",
  specialty: "Strength & Conditioning",
  experience: "8 years",
  bio: "Former competitive powerlifter turned elite coach. Specializes in progressive overload programming and athletic performance optimization.",
  nextSession: "Tomorrow, 07:00 AM",
  phone: "+1 (555) 234-5678",
  stats: {
    clients: 47,
    sessions: 2840,
    rating: 4.9,
  },
};

export const userProfile: UserProfile = {
  name: "Marcus Rivera",
  email: "marcus.r@email.com",
  memberSince: "Jan 2024",
  membership: "Annual Elite",
  tier: "Elite",
  status: "ACTIVE",
  renewalDate: "Oct 2026",
  emergencyContact: {
    name: "Sarah Rivera",
    phone: "+1 (555) 987-6543",
    relation: "Spouse",
  },
};

export const checkInHistory: CheckInRecord[] = [
  { id: "ch1", date: "Mar 5, 2026", time: "06:12 AM", type: "Gym Access" },
  { id: "ch2", date: "Mar 4, 2026", time: "07:00 AM", type: "Class — Metabolic Burn" },
  { id: "ch3", date: "Mar 3, 2026", time: "06:45 AM", type: "Gym Access" },
  { id: "ch4", date: "Mar 2, 2026", time: "09:00 AM", type: "PT Session — Alex Voss" },
  { id: "ch5", date: "Mar 1, 2026", time: "06:30 AM", type: "Gym Access" },
  { id: "ch6", date: "Feb 28, 2026", time: "17:00 PM", type: "Class — Core Fusion" },
  { id: "ch7", date: "Feb 27, 2026", time: "06:00 AM", type: "Gym Access" },
  { id: "ch8", date: "Feb 26, 2026", time: "07:30 AM", type: "Class — Sculpt & Tone" },
];

export const orderHistory: OrderRecord[] = [
  { id: "o1", date: "Feb 25, 2026", items: ["Onyx Whey Isolate", "Shaker Bottle"], total: 74, status: "Delivered" },
  { id: "o2", date: "Feb 10, 2026", items: ["BCAA Recovery"], total: 39, status: "Delivered" },
  { id: "o3", date: "Jan 20, 2026", items: ["Lifting Gloves", "Gym Towel Elite"], total: 54, status: "Delivered" },
  { id: "o4", date: "Jan 5, 2026", items: ["Pre-Workout X", "Creatine Mono"], total: 74, status: "Delivered" },
];

export const upcomingClass = {
  name: "Metabolic Burn",
  instructor: "Alex Voss",
  time: "06:00 AM",
  date: "Tomorrow",
  location: "Studio A",
};
