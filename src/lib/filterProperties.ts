import { Property, PropertyFilters } from "@/types/property";

export function filterProperties(properties: Property[], filters: PropertyFilters): Property[] {
  return properties.filter((p) => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const match = p.name.toLowerCase().includes(q) ||
        p.area.toLowerCase().includes(q) ||
        p.developer.toLowerCase().includes(q);
      if (!match) return false;
    }
    if (filters.area && filters.area !== "All") {
      if (p.area !== filters.area) return false;
    }
    if (filters.type && filters.type !== "All") {
      if (p.type !== filters.type) return false;
    }
    if (filters.category && filters.category !== "All") {
      if (p.category !== filters.category) return false;
    }
    if (filters.budgetMin > 0 && p.price < filters.budgetMin) return false;
    if (filters.budgetMax > 0 && p.price > filters.budgetMax) return false;
    if (filters.bedrooms && filters.bedrooms !== "All") {
      if (filters.bedrooms === "Studio" && p.bedrooms !== 0) return false;
      else if (filters.bedrooms === "4+" && p.bedrooms < 4) return false;
      else if (filters.bedrooms !== "Studio" && filters.bedrooms !== "4+") {
        if (p.bedrooms !== parseInt(filters.bedrooms)) return false;
      }
    }
    return true;
  });
}
