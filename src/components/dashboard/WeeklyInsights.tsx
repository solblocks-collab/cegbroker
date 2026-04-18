import { Bell } from "lucide-react";
import { P, A, G } from "@/lib/constants";

export default function WeeklyInsights() {
  return (
    <div style={{ background: "#fff", border: "1px solid #f0f0f0", borderRadius: 16, padding: 24, marginBottom: 32 }}>
      <div className="flex items-center gap-2" style={{ marginBottom: 16 }}>
        <div className="flex items-center justify-center" style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(245,140,24,0.1)" }}>
          <Bell size={16} style={{ color: A }} />
        </div>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: P }}>Weekly Insights</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: "Dubai Creek Harbour: The Next Downtown?", date: "Mar 28, 2026", tag: "Market Analysis", desc: "Prices up 18% YoY with new infrastructure announcements. Here\u2019s why brokers should focus here." },
          { title: "New Payment Plan Regulations Explained", date: "Mar 25, 2026", tag: "Regulation", desc: "RERA\u2019s new guidelines on post-handover payment plans and what it means for off-plan sales." },
          { title: "Top 5 Under-Market Deals This Week", date: "Mar 24, 2026", tag: "Hot Deals", desc: "Curated list of properties priced below market average with highest ROI potential." },
        ].map((insight) => (
          <div key={insight.title} style={{ border: "1px solid #f0f0f0", borderRadius: 12, padding: 16, cursor: "pointer" }}>
            <div className="flex items-center justify-between" style={{ marginBottom: 8 }}>
              <span style={{ fontSize: 10, fontWeight: 600, color: A, background: "rgba(245,140,24,0.1)", padding: "2px 8px", borderRadius: 9999 }}>{insight.tag}</span>
              <span style={{ fontSize: 10, color: G }}>{insight.date}</span>
            </div>
            <h4 style={{ fontSize: 14, fontWeight: 700, color: P, marginBottom: 8 }}>{insight.title}</h4>
            <p style={{ fontSize: 12, color: G, lineHeight: 1.7 }}>{insight.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
