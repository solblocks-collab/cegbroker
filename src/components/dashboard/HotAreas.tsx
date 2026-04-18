import { TrendingUp } from "lucide-react";
import { P, A, G } from "@/lib/constants";

const hotAreas = [
  { name: "Dubai Marina", avgPrice: "AED 1,850/sqft", yield: "6.8%", demand: "Very High", trend: "+12%" },
  { name: "Downtown Dubai", avgPrice: "AED 2,400/sqft", yield: "6.1%", demand: "High", trend: "+8%" },
  { name: "Dubai Creek Harbour", avgPrice: "AED 1,650/sqft", yield: "7.9%", demand: "Very High", trend: "+18%" },
  { name: "JVC", avgPrice: "AED 950/sqft", yield: "8.6%", demand: "High", trend: "+22%" },
  { name: "Business Bay", avgPrice: "AED 1,700/sqft", yield: "7.2%", demand: "High", trend: "+14%" },
];

export default function HotAreas() {
  return (
    <div style={{ background: "#fff", border: "1px solid #f0f0f0", borderRadius: 16 }}>
      <div style={{ padding: 24, borderBottom: "1px solid #f0f0f0" }}>
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center" style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(245,140,24,0.1)" }}>
            <TrendingUp size={16} style={{ color: A }} />
          </div>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: P }}>Hot Areas Right Now</h2>
        </div>
      </div>
      <div>
        {hotAreas.map((area, i) => (
          <div key={area.name} className="flex items-center justify-between" style={{ padding: "16px 24px", borderBottom: i < hotAreas.length - 1 ? "1px solid #f0f0f0" : "none" }}>
            <div>
              <p style={{ fontSize: 14, fontWeight: 700, color: P }}>{area.name}</p>
              <p style={{ fontSize: 12, color: G }}>{area.avgPrice} avg.</p>
            </div>
            <div className="flex items-center gap-4">
              <div style={{ textAlign: "right" }}>
                <p style={{ fontSize: 12, color: G }}>Yield</p>
                <p style={{ fontSize: 14, fontWeight: 700, color: P }}>{area.yield}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ fontSize: 12, color: G }}>Trend</p>
                <p style={{ fontSize: 14, fontWeight: 700, color: "#16a34a" }}>{area.trend}</p>
              </div>
              <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 9999, background: area.demand === "Very High" ? "#f0fdf4" : "#eff6ff", color: area.demand === "Very High" ? "#16a34a" : "#2563eb" }}>
                {area.demand}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
