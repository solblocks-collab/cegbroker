import { FileText } from "lucide-react";
import { P, A, G } from "@/lib/constants";

export default function SalesToolkit() {
  return (
    <div style={{ background: "#fff", border: "1px solid #f0f0f0", borderRadius: 16, padding: 24 }}>
      <div className="flex items-center gap-2" style={{ marginBottom: 16 }}>
        <div className="flex items-center justify-center" style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(245,140,24,0.1)" }}>
          <FileText size={16} style={{ color: A }} />
        </div>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: P }}>Sales Toolkit</h2>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          { title: "Property Pitch Decks", desc: "Professional presentations for each featured project", icon: "PDF", count: "24 decks" },
          { title: "WhatsApp Scripts", desc: "Proven conversation templates for client outreach", icon: "TXT", count: "12 scripts" },
          { title: "Email Templates", desc: "Follow-up sequences, intro emails, and closing templates", icon: "DOC", count: "18 templates" },
          { title: "ROI Calculators", desc: "Interactive tools to show clients projected returns", icon: "XLS", count: "6 tools" },
          { title: "Market Reports", desc: "Monthly Dubai market overview for client sharing", icon: "PDF", count: "Updated monthly" },
        ].map((tool) => (
          <div key={tool.title} className="flex items-center justify-between" style={{ border: "1px solid #f0f0f0", borderRadius: 12, padding: 16, cursor: "pointer" }}>
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center" style={{ width: 36, height: 36, borderRadius: 8, background: "rgba(245,140,24,0.1)" }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: A }}>{tool.icon}</span>
              </div>
              <div>
                <h4 style={{ fontSize: 14, fontWeight: 700, color: P }}>{tool.title}</h4>
                <p style={{ fontSize: 12, color: G }}>{tool.desc}</p>
              </div>
            </div>
            <span style={{ fontSize: 10, color: G, whiteSpace: "nowrap" }}>{tool.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
