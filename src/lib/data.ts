import type { Property, Expert, MarketItem } from "./types";

// Inline SVG placeholder so the app needs no external images / network.
function img(label: string, from: string, to: string) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='560'>
    <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0' stop-color='${from}'/><stop offset='1' stop-color='${to}'/>
    </linearGradient></defs>
    <rect width='800' height='560' fill='url(#g)'/>
    <text x='50%' y='52%' font-family='Arial' font-size='34' font-weight='bold'
      fill='rgba(255,255,255,0.92)' text-anchor='middle'>${label}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const properties: Property[] = [
  {
    id: "p1",
    title: "Modern 3 Bed Apartment",
    type: "Apartment",
    listing: "buy",
    location: "Gulshan-2",
    city: "Dhaka",
    price: 14500000,
    beds: 3,
    baths: 3,
    area: 1850,
    verified: true,
    image: img("Gulshan Apartment", "#22b573", "#0f6340"),
    description:
      "A spacious, light-filled apartment in the heart of Gulshan with verified legal documents and a clean title history.",
  },
  {
    id: "p2",
    title: "Residential Plot — RAJUK Approved",
    type: "Plot",
    listing: "buy",
    location: "Bashundhara R/A",
    city: "Dhaka",
    price: 9800000,
    beds: 0,
    baths: 0,
    area: 2400,
    verified: true,
    image: img("Bashundhara Plot", "#16a05f", "#0c3d2c"),
    description:
      "A 5-katha corner plot in a planned block, fully verified with mutation and up-to-date land records.",
  },
  {
    id: "p3",
    title: "Family House with Garden",
    type: "House",
    listing: "buy",
    location: "Uttara Sector 7",
    city: "Dhaka",
    price: 32000000,
    beds: 5,
    baths: 4,
    area: 3600,
    verified: true,
    image: img("Uttara House", "#34d27f", "#128050"),
    description:
      "A two-storey independent house with a private garden, parking for two cars and verified ownership.",
  },
  {
    id: "p4",
    title: "Cozy 2 Bed Rental Flat",
    type: "Apartment",
    listing: "rent",
    location: "Dhanmondi",
    city: "Dhaka",
    price: 38000,
    beds: 2,
    baths: 2,
    area: 1100,
    verified: true,
    image: img("Dhanmondi Flat", "#22b573", "#0f6340"),
    description:
      "Ready-to-move 2 bedroom flat near Dhanmondi lake with verified landlord and transparent agreement.",
  },
  {
    id: "p5",
    title: "Commercial Office Space",
    type: "Commercial",
    listing: "rent",
    location: "Motijheel",
    city: "Dhaka",
    price: 120000,
    beds: 0,
    baths: 2,
    area: 2800,
    verified: true,
    image: img("Motijheel Office", "#16a05f", "#0c3d2c"),
    description:
      "Open-plan office floor in the central business district, ideal for growing teams.",
  },
  {
    id: "p6",
    title: "Agricultural Land",
    type: "Land",
    listing: "buy",
    location: "Savar",
    city: "Dhaka",
    price: 4500000,
    beds: 0,
    baths: 0,
    area: 14400,
    verified: false,
    image: img("Savar Land", "#34d27f", "#128050"),
    description:
      "20 decimal agricultural land near the highway. Verification in progress with our survey team.",
  },
  {
    id: "p7",
    title: "Luxury Penthouse",
    type: "Apartment",
    listing: "buy",
    location: "Banani",
    city: "Dhaka",
    price: 58000000,
    beds: 4,
    baths: 5,
    area: 4200,
    verified: true,
    image: img("Banani Penthouse", "#22b573", "#0f6340"),
    description:
      "Top-floor penthouse with rooftop access, premium finishes and fully verified documentation.",
  },
  {
    id: "p8",
    title: "Studio Apartment",
    type: "Apartment",
    listing: "rent",
    location: "Mohakhali",
    city: "Dhaka",
    price: 22000,
    beds: 1,
    baths: 1,
    area: 650,
    verified: true,
    image: img("Mohakhali Studio", "#16a05f", "#0c3d2c"),
    description:
      "Compact, well-connected studio perfect for professionals. Verified rental terms.",
  },
  {
    id: "p9",
    title: "Seaside Plot",
    type: "Plot",
    listing: "buy",
    location: "Cox's Bazar",
    city: "Chattogram",
    price: 7200000,
    beds: 0,
    baths: 0,
    area: 3200,
    verified: true,
    image: img("Cox's Bazar Plot", "#34d27f", "#128050"),
    description:
      "Investment plot a short drive from the beach, with clean records and verified boundaries.",
  },
];

export const experts: Expert[] = [
  {
    id: "e1",
    name: "Adv. Rahima Khatun",
    role: "Property & Land Lawyer",
    category: "Lawyer",
    location: "Dhaka",
    rating: 4.9,
    reviews: 132,
    projects: 410,
    verified: true,
    image: img("Lawyer", "#22b573", "#0f6340"),
  },
  {
    id: "e2",
    name: "Eng. Tanvir Ahmed",
    role: "Licensed Land Surveyor",
    category: "Surveyor",
    location: "Dhaka",
    rating: 4.8,
    reviews: 98,
    projects: 320,
    verified: true,
    image: img("Surveyor", "#16a05f", "#0c3d2c"),
  },
  {
    id: "e3",
    name: "Ar. Nusrat Jahan",
    role: "Residential Architect",
    category: "Architect",
    location: "Dhaka",
    rating: 5.0,
    reviews: 76,
    projects: 64,
    verified: true,
    image: img("Architect", "#34d27f", "#128050"),
  },
  {
    id: "e4",
    name: "BuildRight Constructions",
    role: "Turnkey Contractor",
    category: "Contractor",
    location: "Dhaka",
    rating: 4.7,
    reviews: 54,
    projects: 41,
    verified: true,
    image: img("Contractor", "#22b573", "#0f6340"),
  },
  {
    id: "e5",
    name: "Studio Décor",
    role: "Interior Design Studio",
    category: "Interior Designer",
    location: "Chattogram",
    rating: 4.9,
    reviews: 88,
    projects: 120,
    verified: true,
    image: img("Interior", "#16a05f", "#0c3d2c"),
  },
  {
    id: "e6",
    name: "Eng. Sabbir Hossain",
    role: "Structural Engineer",
    category: "Surveyor",
    location: "Sylhet",
    rating: 4.8,
    reviews: 61,
    projects: 150,
    verified: true,
    image: img("Engineer", "#34d27f", "#128050"),
  },
];

export const marketItems: MarketItem[] = [
  { id: "m1", name: "Premium Cement (50kg)", category: "Construction", price: 580, unit: "bag", vendor: "Crown Cement", rating: 4.7, image: img("Cement", "#22b573", "#0f6340") },
  { id: "m2", name: "MS Rod 60 Grade", category: "Construction", price: 92000, unit: "ton", vendor: "BSRM", rating: 4.8, image: img("Steel Rod", "#16a05f", "#0c3d2c") },
  { id: "m3", name: "Vitrified Floor Tiles", category: "Finishing", price: 145, unit: "sqft", vendor: "RAK Ceramics", rating: 4.6, image: img("Tiles", "#34d27f", "#128050") },
  { id: "m4", name: "Solid Wood Door", category: "Finishing", price: 18500, unit: "piece", vendor: "Partex", rating: 4.5, image: img("Wood Door", "#22b573", "#0f6340") },
  { id: "m5", name: "Modular Kitchen Set", category: "Interior", price: 165000, unit: "set", vendor: "Hatil", rating: 4.9, image: img("Kitchen", "#16a05f", "#0c3d2c") },
  { id: "m6", name: "LED Panel Lights", category: "Electrical", price: 850, unit: "piece", vendor: "Walton", rating: 4.4, image: img("Lights", "#34d27f", "#128050") },
  { id: "m7", name: "Weatherproof Paint", category: "Finishing", price: 4200, unit: "bucket", vendor: "Berger", rating: 4.7, image: img("Paint", "#22b573", "#0f6340") },
  { id: "m8", name: "Sanitary Ware Set", category: "Interior", price: 32000, unit: "set", vendor: "Sharif", rating: 4.5, image: img("Sanitary", "#16a05f", "#0c3d2c") },
];

export const stats = [
  { value: "5,000+", label: "Verified Properties" },
  { value: "2,500+", label: "Happy Clients" },
  { value: "500+", label: "Expert Partners" },
  { value: "98%", label: "Success Rate" },
];
