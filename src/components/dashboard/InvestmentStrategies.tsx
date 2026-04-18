import { LineChart } from "lucide-react";
import { P, A, G } from "@/lib/constants";

export default function InvestmentStrategies() {
  return (
    <div style={{ background: "#fff", border: "1px solid #f0f0f0", borderRadius: 16, padding: 24 }}>
      <div className="flex items-center gap-2" style={{ marginBottom: 16 }}>
        <div className="flex items-center justify-center" style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(245,140,24,0.1)" }}>
          <LineChart size={16} style={{ color: A }} />
        </div>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: P }}>Investment Strategies</h2>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          { title: "Off-Plan Flip", desc: "Buy at launch price, sell before completion for 20-30% gain", tag: "High Return" },
          { title: "Rental Yield Play", desc: "Target 7%+ yield areas like JVC, Creek Harbour for steady income", tag: "Steady Income" },
          { title: "Short-Term Airbnb", desc: "Marina, Downtown units earning 10-15% via holiday rentals", tag: "High Cash Flow" },
          { title: "Golden Visa Route", desc: "AED 2M+ properties qualifying for 10-year UAE residency", tag: "Lifestyle" },
        ].map((s) => (
          <div key={s.title} style={{ border: "1px solid #f0f0f0", borderRadius: 12, padding: 16, cursor: "pointer" }}>
            <div className="flex items-center justify-between" style={{ marginBottom: 4 }}>
              <h4 style={{ fontSize: 14, fontWeight: 700, color: P }}>{s.title}</h4>
              <span style={{ fontSize: 10, fontWeight: 600, color: A, background: "rgba(245,140,24,0.1)", padding: "2px 8px", borderRadius: 9999 }}>{s.tag}</span>
            </div>
            <p style={{ fontSize: 12, color: G }}>{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
