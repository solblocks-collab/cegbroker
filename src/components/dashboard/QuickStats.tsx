import { BarChart3, Building2, DollarSign, TrendingUp } from "lucide-react";
import { P, A, G } from "@/lib/constants";

export default function QuickStats() {
  const stats = [
    { icon: Building2, label: "Active Deals", value: "127", change: "+12 this week" },
    { icon: DollarSign, label: "YTD Earnings", value: "$39,200", change: "+$8,200 pending" },
    { icon: TrendingUp, label: "Avg. ROI", value: "11.8%", change: "Across all deals" },
    { icon: BarChart3, label: "Your Conversions", value: "8", change: "This quarter" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4" style={{ marginBottom: 32 }}>
      {stats.map((stat) => (
        <div key={stat.label} style={{ background: "#fff", border: "1px solid #f0f0f0", borderRadius: 16, padding: 20 }}>
          <div className="flex items-center gap-3" style={{ marginBottom: 12 }}>
            <div className="flex items-center justify-center" style={{ width: 36, height: 36, borderRadius: 8, background: "rgba(245,140,24,0.1)" }}>
              <stat.icon size={18} style={{ color: A }} />
            </div>
            <span style={{ fontSize: 12, color: G }}>{stat.label}</span>
          </div>
          <p style={{ fontSize: 24, fontWeight: 700, color: P }}>{stat.value}</p>
          <p style={{ fontSize: 12, color: G, marginTop: 4 }}>{stat.change}</p>
        </div>
      ))}
    </div>
  );
}
