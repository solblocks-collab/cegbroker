"use client";

import { useState } from "react";
import { Building2 } from "lucide-react";
import { PropertyFilters } from "@/types/property";
import { properties } from "@/data/properties";
import { filterProperties } from "@/lib/filterProperties";
import { G } from "@/lib/constants";
import PropertyFiltersBar from "./PropertyFiltersBar";
import PropertyCard from "./PropertyCard";

const defaultFilters: PropertyFilters = {
  search: "",
  area: "All",
  type: "All",
  category: "All",
  budgetMin: 0,
  budgetMax: 0,
  bedrooms: "All",
};

export default function DealMarketplace() {
  const [filters, setFilters] = useState<PropertyFilters>(defaultFilters);
  const filtered = filterProperties(properties, filters);

  return (
    <div style={{ background: "#fff", border: "1px solid #f0f0f0", borderRadius: 16, marginBottom: 32 }}>
      <PropertyFiltersBar
        filters={filters}
        onFiltersChange={setFilters}
        resultCount={filtered.length}
        totalCount={properties.length}
      />

      <div style={{ padding: 24 }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "48px 24px" }}>
            <Building2 size={40} style={{ color: "#e0e0e0", margin: "0 auto 16px" }} />
            <p style={{ fontSize: 16, fontWeight: 600, color: "#999", marginBottom: 4 }}>No properties match your filters</p>
            <p style={{ fontSize: 14, color: G }}>Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
