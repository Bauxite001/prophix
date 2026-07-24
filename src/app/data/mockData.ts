import imgPro1 from "../../imports/image-1.png";
import imgPro2 from "../../imports/image-2.png";
import imgPro3 from "../../imports/image-4.png";
import imgPro4 from "figma:asset/f97c34bda6a6a4624db2f8609c839183edd6ac23.png";

export interface Pro {
  id: number;
  trade: string;
  name: string;
  rating: number;
  reviews: number;
  jobs: number;
  img: string;
  location: string;
  state: string;
  city: string;
  bio: string;
  hourlyRate: number;
  yearsExp: number;
  verified: boolean;
  available: boolean;
  skills: string[];
  portfolio: string[];
}

export const MOCK_PROS: Pro[] = [
  {
    id: 1,
    trade: "Electrician",
    name: "Chidi Okonkwo",
    rating: 4.9,
    reviews: 84,
    jobs: 184,
    img: imgPro1,
    location: "Ikeja, Lagos",
    state: "Lagos",
    city: "Ikeja",
    bio: "Licensed electrical engineer with 8+ years experience in residential and commercial wiring, solar installations, and distribution boards. COREN certified.",
    hourlyRate: 15000,
    yearsExp: 8,
    verified: true,
    available: true,
    skills: ["Residential Wiring", "Solar Installation", "Distribution Boards", "CCTV Installation", "Inverter Setup"],
    portfolio: [
      "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400",
      "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400",
    ],
  },
  {
    id: 2,
    trade: "Plumber",
    name: "Amaka Eze",
    rating: 4.8,
    reviews: 67,
    jobs: 142,
    img: imgPro2,
    location: "Lekki, Lagos",
    state: "Lagos",
    city: "Lekki",
    bio: "Certified master plumber specialising in pipe repairs, water systems, and bathroom installations across Lagos. 10 years in trade.",
    hourlyRate: 12000,
    yearsExp: 10,
    verified: true,
    available: true,
    skills: ["Pipe Repairs", "Bathroom Installations", "Water Heaters", "Drainage Systems", "Borehole Pumps"],
    portfolio: [
      "https://images.unsplash.com/photo-1621905252472-943afaa20e20?w=400",
    ],
  },
  {
    id: 3,
    trade: "Tiler",
    name: "Bashir Musa",
    rating: 4.9,
    reviews: 45,
    jobs: 96,
    img: imgPro3,
    location: "Surulere, Lagos",
    state: "Lagos",
    city: "Surulere",
    bio: "Expert tiler with precision work on floors, walls, and wet rooms. Specialises in large-format and mosaic tiles. Over 7 years experience.",
    hourlyRate: 10000,
    yearsExp: 7,
    verified: true,
    available: false,
    skills: ["Floor Tiling", "Wall Tiling", "Mosaic Work", "Large-Format Tiles", "Wet Room Installation"],
    portfolio: [],
  },
  {
    id: 4,
    trade: "Solar Installer",
    name: "Tunde Bakare",
    rating: 4.7,
    reviews: 58,
    jobs: 121,
    img: imgPro4,
    location: "Victoria Island, Lagos",
    state: "Lagos",
    city: "Victoria Island",
    bio: "NABCEP-certified solar professional. Designs and installs off-grid and hybrid solar systems for homes and businesses across Nigeria.",
    hourlyRate: 20000,
    yearsExp: 6,
    verified: true,
    available: true,
    skills: ["Off-grid Systems", "Hybrid Systems", "Solar Panel Installation", "Battery Configuration", "Inverter Setup"],
    portfolio: [
      "https://images.unsplash.com/photo-1780445392694-c95056ed12e2?w=400",
    ],
  },
  {
    id: 5,
    trade: "Mason",
    name: "Emeka Obi",
    rating: 4.6,
    reviews: 39,
    jobs: 78,
    img: imgPro1,
    location: "Abuja, FCT (Abuja)",
    state: "FCT (Abuja)",
    city: "Abuja",
    bio: "Professional mason with expertise in brickwork, block laying, and plastering. Experienced with commercial and residential projects in Abuja.",
    hourlyRate: 11000,
    yearsExp: 12,
    verified: true,
    available: true,
    skills: ["Brickwork", "Block Laying", "Plastering", "Foundation Work", "Rendering"],
    portfolio: [],
  },
  {
    id: 6,
    trade: "Painter",
    name: "Kemi Adeyemi",
    rating: 4.8,
    reviews: 51,
    jobs: 103,
    img: imgPro2,
    location: "Port Harcourt, Rivers",
    state: "Rivers",
    city: "Port Harcourt",
    bio: "Interior and exterior painting specialist. Experienced in decorative finishes, texture painting, and waterproofing. Based in Port Harcourt.",
    hourlyRate: 9000,
    yearsExp: 9,
    verified: true,
    available: true,
    skills: ["Interior Painting", "Exterior Painting", "Texture Finishes", "Waterproofing", "Wallpaper Installation"],
    portfolio: [],
  },
  {
    id: 7,
    trade: "Electrician",
    name: "Sule Abdullahi",
    rating: 4.7,
    reviews: 33,
    jobs: 67,
    img: imgPro3,
    location: "Kano, Kano",
    state: "Kano",
    city: "Kano",
    bio: "Licensed electrician with over 5 years serving homes and commercial properties in Kano. Specialises in rewiring and solar integration.",
    hourlyRate: 13000,
    yearsExp: 5,
    verified: true,
    available: true,
    skills: ["Rewiring", "Solar Integration", "Panel Upgrades", "Emergency Repairs", "Outdoor Lighting"],
    portfolio: [],
  },
  {
    id: 8,
    trade: "Carpenter",
    name: "Ngozi Nwachukwu",
    rating: 4.9,
    reviews: 72,
    jobs: 155,
    img: imgPro4,
    location: "Enugu, Enugu",
    state: "Enugu",
    city: "Enugu",
    bio: "Master carpenter specialising in custom furniture, fitted wardrobes, and structural woodwork. 15 years of craftsmanship excellence.",
    hourlyRate: 14000,
    yearsExp: 15,
    verified: true,
    available: true,
    skills: ["Custom Furniture", "Fitted Wardrobes", "Roofing Framework", "Door Frames", "Decking"],
    portfolio: [],
  },
];

export interface Job {
  id: number;
  title: string;
  trade: string;
  location: string;
  state: string;
  budget: string;
  description: string;
  postedDate: string;
  status: "open" | "in-progress" | "completed" | "cancelled";
  quotes: number;
  urgent: boolean;
}

export const MOCK_CUSTOMER_JOBS: Job[] = [
  {
    id: 101,
    title: "Fix electrical fault in living room",
    trade: "Electrical",
    location: "Lekki, Lagos",
    state: "Lagos",
    budget: "₦25,000 – ₦40,000",
    description: "Lights flickering and one wall socket not working. Need a licensed electrician.",
    postedDate: "2026-07-10",
    status: "open",
    quotes: 3,
    urgent: true,
  },
  {
    id: 102,
    title: "Bathroom tile replacement",
    trade: "Tiling",
    location: "Ikeja, Lagos",
    state: "Lagos",
    budget: "₦60,000 – ₦90,000",
    description: "Replace cracked tiles in master bathroom — about 12sqm. Supply and install.",
    postedDate: "2026-07-08",
    status: "in-progress",
    quotes: 5,
    urgent: false,
  },
  {
    id: 103,
    title: "Solar panel installation – 5kVA",
    trade: "Solar Installation",
    location: "Victoria Island, Lagos",
    state: "Lagos",
    budget: "₦500,000 – ₦700,000",
    description: "Full off-grid solar setup for 3-bedroom duplex. Supply and install all components.",
    postedDate: "2026-07-01",
    status: "completed",
    quotes: 7,
    urgent: false,
  },
];

export const MOCK_PRO_JOBS: Job[] = [
  {
    id: 201,
    title: "Distribution board upgrade",
    trade: "Electrical",
    location: "Abuja, FCT (Abuja)",
    state: "FCT (Abuja)",
    budget: "₦80,000 – ₦120,000",
    description: "Upgrade old distribution board to modern 3-phase system in commercial property.",
    postedDate: "2026-07-12",
    status: "open",
    quotes: 2,
    urgent: false,
  },
  {
    id: 202,
    title: "Rewire 2-bedroom apartment",
    trade: "Electrical",
    location: "Surulere, Lagos",
    state: "Lagos",
    budget: "₦45,000 – ₦65,000",
    description: "Complete rewiring of a 2-bedroom apartment. Existing wiring is old and faulty.",
    postedDate: "2026-07-11",
    status: "open",
    quotes: 4,
    urgent: true,
  },
  {
    id: 203,
    title: "Outdoor security lighting",
    trade: "Electrical",
    location: "Port Harcourt, Rivers",
    state: "Rivers",
    budget: "₦35,000 – ₦50,000",
    description: "Install 6 security floodlights around a commercial property perimeter.",
    postedDate: "2026-07-09",
    status: "open",
    quotes: 1,
    urgent: false,
  },
];

export const MOCK_MESSAGES = [
  {
    id: 1,
    proName: "Chidi Okonkwo",
    proTrade: "Electrician",
    proImg: imgPro1,
    lastMessage: "I can come by tomorrow morning at 9am, does that work for you?",
    time: "10 min ago",
    unread: 2,
  },
  {
    id: 2,
    proName: "Amaka Eze",
    proTrade: "Plumber",
    proImg: imgPro2,
    lastMessage: "The quote I sent covers all materials and labour.",
    time: "1 hr ago",
    unread: 0,
  },
  {
    id: 3,
    proName: "Bashir Musa",
    proTrade: "Tiler",
    proImg: imgPro3,
    lastMessage: "Job completed! Please drop a review when you get the chance.",
    time: "2 days ago",
    unread: 0,
  },
];
