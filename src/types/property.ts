export interface Property {
  id: string;
  name: string;
  developer: string;
  area: string;
  type: "Off-Plan" | "Ready";
  category: "Apartment" | "Villa" | "Townhouse" | "Penthouse" | "Studio";
  bedrooms: number; // 0 = Studio
  bathrooms: number;
  sizeSqft: number;
  price: number;
  roi: number;
  rentalYield: number;
  paymentPlan: string;
  handoverDate?: string;
  hot: boolean;
  description: string;
  amenities: string[];
  image: string;
  locationHighlights: string[];
}

export interface PropertyFilters {
  search: string;
  area: string;
  type: string;
  category: string;
  budgetMin: number;
  budgetMax: number;
  bedrooms: string;
}
