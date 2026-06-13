export type Listing = "buy" | "rent";

export interface Property {
  id: string;
  title: string;
  type: "Apartment" | "House" | "Land" | "Commercial" | "Plot";
  listing: Listing;
  location: string;
  city: string;
  price: number; // BDT
  beds: number;
  baths: number;
  area: number; // sqft
  verified: boolean;
  image: string;
  description: string;
}

export interface Expert {
  id: string;
  name: string;
  role: string;
  category: "Lawyer" | "Surveyor" | "Architect" | "Contractor" | "Interior Designer";
  location: string;
  rating: number;
  reviews: number;
  projects: number;
  verified: boolean;
  image: string;
}

export interface MarketItem {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  vendor: string;
  rating: number;
  image: string;
}

export interface Inquiry {
  id: string;
  kind: "verify" | "contact" | "sell" | "build" | "property";
  name: string;
  email: string;
  phone?: string;
  message?: string;
  meta?: Record<string, string>;
  createdAt: string;
}
