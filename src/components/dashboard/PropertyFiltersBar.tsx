"use client";

import { useState } from "react";
import { ChevronDown, Filter, Search, X } from "lucide-react";
import { PropertyFilters } from "@/types/property";
import { areas, categories } from "@/data/properties";
import { P, A, G } from "@/lib/constants";

const budgetPresets = [
  { label: "Any", min: 0, max: 0 },
  { label: "Under 1M", min: 0, max: 1000000 },
  { label: "1M – 2M", min: 1000000, max: 2000000 },
  { label: "2M – 5M", min: 2000000, max: 5000000 },
  { label: "5M – 10M", min: 5000000, max: 10000000 },
  { label: "10M+", min: 10000000, max: 0 },
];

const bedroomOptions = ["All", "Studio", "1", "2", "3", "4+"];

interface Props {
  filters: PropertyFilters;
  onFiltersChange: (filters: PropertyFilters) => void;
  resultCount: number;
  totalCount: number;
}

export default function PropertyFiltersBar({ filters, onFiltersChange, resultCount, totalCount }: Props) {
  const [expanded, setExpanded] = useState(false);

  const update = (patch: Partial<PropertyFilters>) => {
    onFiltersChange({ ...filters, ...patch });
  };

  const activeCount = [
    filters.area !== "All" && filters.area,
    filters.type !== "All" && filters.type,
    filters.category !== "All" && filters.category,
    filters.bedrooms !== "All" && filters.bedrooms,
    (filters.budgetMin > 0 || filters.budgetMax > 0),
  ].filter(Boolean).length;

  const clearAll = () => {
    onFiltersChange({ search: "", area: "All", type: "All", category: "All", budgetMin: 0, budgetMax: 0, bedrooms: "All" });
  };

  const selectStyle = {
    border: "1px solid #f0f0f0",
    borderRadius: 8,
    padding: "8px 12px",
    fontSize: 13,
    color: P,
    background: "#fff",
    outline: "none",
    cursor: "pointer",
    minWidth: 130,
  };

  return (
    <div>
      {/* Search & Filter Toggle */}
      <div style={{ padding: 24, borderBottom: "1px solid #f0f0f0" }}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: P }}>Live Deal Marketplace</h2>
            <p style={{ fontSize: 14, color: G }}>
              {resultCount === totalCount ? `${totalCount} properties` : `${resultCount} of ${totalCount} properties`}
            </p>
          </div>
          <div className="flex gap-2">
            <div style={{ position: "relative" }}>
              <Search size={16} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: G }} />
              <input
                type="text"
                placeholder="Search properties..."
                value={filters.search}
                onChange={(e) => update({ search: e.target.value })}
                style={{ paddingLeft: 36, paddingRight: 16, paddingTop: 8, paddingBottom: 8, fontSize: 14, border: "1px solid #f0f0f0", borderRadius: 8, background: "#f8f8f8", color: P, outline: "none" }}
              />
            </div>
            <button
              onClick={() => setExpanded(!expanded)}
              className="inline-flex items-center gap-2"
              style={{ border: "1px solid #f0f0f0", color: activeCount > 0 ? A : G, padding: "8px 12px", borderRadius: 8, fontSize: 14, cursor: "pointer", background: activeCount > 0 ? "rgba(245,140,24,0.05)" : "#fff", fontWeight: activeCount > 0 ? 600 : 400 }}
            >
              <Filter size={14} />
              Filters{activeCount > 0 && ` (${activeCount})`}
              <ChevronDown size={14} style={{ transform: expanded ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }} />
            </button>
          </div>
        </div>
      </div>

      {/* Expanded Filters */}
      {expanded && (
        <div style={{ padding: "16px 24px", borderBottom: "1px solid #f0f0f0", background: "#fafafa" }}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {/* Area */}
            <div>
              <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: G, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.05em" }}>Area</label>
              <select value={filters.area} onChange={(e) => update({ area: e.target.value })} style={selectStyle}>
                <option value="All">All Areas</option>
                {areas.map((a) => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>

            {/* Type */}
            <div>
              <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: G, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.05em" }}>Type</label>
              <select value={filters.type} onChange={(e) => update({ type: e.target.value })} style={selectStyle}>
                <option value="All">All Types</option>
                <option value="Off-Plan">Off-Plan</option>
                <option value="Ready">Ready</option>
              </select>
            </div>

            {/* Category */}
            <div>
              <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: G, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.05em" }}>Category</label>
              <select value={filters.category} onChange={(e) => update({ category: e.target.value })} style={selectStyle}>
                <option value="All">All</option>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* Bedrooms */}
            <div>
              <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: G, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.05em" }}>Bedrooms</label>
              <select value={filters.bedrooms} onChange={(e) => update({ bedrooms: e.target.value })} style={selectStyle}>
                {bedroomOptions.map((b) => <option key={b} value={b}>{b === "All" ? "Any" : b === "Studio" ? "Studio" : `${b} BR`}</option>)}
              </select>
            </div>

            {/* Budget */}
            <div>
              <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: G, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.05em" }}>Budget</label>
              <select
                value={budgetPresets.find((b) => b.min === filters.budgetMin && b.max === filters.budgetMax)?.label || "Any"}
                onChange={(e) => {
                  const preset = budgetPresets.find((b) => b.label === e.target.value);
                  if (preset) update({ budgetMin: preset.min, budgetMax: preset.max });
                }}
                style={selectStyle}
              >
                {budgetPresets.map((b) => <option key={b.label} value={b.label}>{b.label}</option>)}
              </select>
            </div>

            {/* Clear */}
            <div style={{ display: "flex", alignItems: "flex-end" }}>
              <button onClick={clearAll} className="inline-flex items-center gap-1" style={{ fontSize: 13, fontWeight: 600, color: "#dc2626", background: "none", border: "none", cursor: "pointer", padding: "8px 0" }}>
                <X size={14} /> Clear All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Active Filter Tags */}
      {activeCount > 0 && (
        <div className="flex flex-wrap gap-2" style={{ padding: "12px 24px", borderBottom: "1px solid #f0f0f0" }}>
          {filters.area !== "All" && (
            <span onClick={() => update({ area: "All" })} style={{ fontSize: 12, background: "rgba(245,140,24,0.08)", color: A, fontWeight: 600, border: "1px solid rgba(245,140,24,0.2)", padding: "4px 12px", borderRadius: 9999, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
              {filters.area} <X size={12} />
            </span>
          )}
          {filters.type !== "All" && (
            <span onClick={() => update({ type: "All" })} style={{ fontSize: 12, background: "rgba(245,140,24,0.08)", color: A, fontWeight: 600, border: "1px solid rgba(245,140,24,0.2)", padding: "4px 12px", borderRadius: 9999, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
              {filters.type} <X size={12} />
            </span>
          )}
          {filters.category !== "All" && (
            <span onClick={() => update({ category: "All" })} style={{ fontSize: 12, background: "rgba(245,140,24,0.08)", color: A, fontWeight: 600, border: "1px solid rgba(245,140,24,0.2)", padding: "4px 12px", borderRadius: 9999, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
              {filters.category} <X size={12} />
            </span>
          )}
          {filters.bedrooms !== "All" && (
            <span onClick={() => update({ bedrooms: "All" })} style={{ fontSize: 12, background: "rgba(245,140,24,0.08)", color: A, fontWeight: 600, border: "1px solid rgba(245,140,24,0.2)", padding: "4px 12px", borderRadius: 9999, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
              {filters.bedrooms === "Studio" ? "Studio" : `${filters.bedrooms} BR`} <X size={12} />
            </span>
          )}
          {(filters.budgetMin > 0 || filters.budgetMax > 0) && (
            <span onClick={() => update({ budgetMin: 0, budgetMax: 0 })} style={{ fontSize: 12, background: "rgba(245,140,24,0.08)", color: A, fontWeight: 600, border: "1px solid rgba(245,140,24,0.2)", padding: "4px 12px", borderRadius: 9999, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
              {budgetPresets.find((b) => b.min === filters.budgetMin && b.max === filters.budgetMax)?.label || "Custom"} <X size={12} />
            </span>
          )}
        </div>
      )}
    </div>
  );
}
