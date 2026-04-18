import { DollarSign } from "lucide-react";
import { P, A, G } from "@/lib/constants";

export default function CommissionTracker() {
  return (
    <div style={{ background: "#fff", border: "1px solid #f0f0f0", borderRadius: 16 }}>
      <div style={{ padding: 24, borderBottom: "1px solid #f0f0f0" }}>
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center" style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(245,140,24,0.1)" }}>
            <DollarSign size={16} style={{ color: A }} />
          </div>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: P }}>Commission Tracker</h2>
        </div>
      </div>
      <div style={{ padding: 24 }}>
        <div className="grid grid-cols-3 gap-3" style={{ marginBottom: 24 }}>
          <div style={{ background: "#f0fdf4", borderRadius: 12, padding: 12, textAlign: "center" }}>
            <p style={{ fontSize: 12, color: "#16a34a" }}>Paid</p>
            <p style={{ fontSize: 18, fontWeight: 700, color: "#15803d" }}>$12,400</p>
          </div>
          <div style={{ background: "#fffbeb", borderRadius: 12, padding: 12, textAlign: "center" }}>
            <p style={{ fontSize: 12, color: "#d97706" }}>Pending</p>
            <p style={{ fontSize: 18, fontWeight: 700, color: "#b45309" }}>$8,200</p>
          </div>
          <div style={{ background: "#eff6ff", borderRadius: 12, padding: 12, textAlign: "center" }}>
            <p style={{ fontSize: 12, color: "#2563eb" }}>Processing</p>
            <p style={{ fontSize: 18, fontWeight: 700, color: "#1d4ed8" }}>$18,600</p>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[
            { deal: "Marina Heights 2BR", client: "J. Mueller", amount: "$12,400", status: "Paid", bgColor: "#f0fdf4", textColor: "#16a34a" },
            { deal: "Creek Vista 1BR", client: "A. Schmidt", amount: "$8,200", status: "Pending", bgColor: "#fffbeb", textColor: "#d97706" },
            { deal: "DWTN Residences 3BR", client: "M. Weber", amount: "$18,600", status: "Processing", bgColor: "#eff6ff", textColor: "#2563eb" },
          ].map((item) => (
            <div key={item.deal} className="flex items-center justify-between" style={{ padding: "8px 0" }}>
              <div>
                <p style={{ fontSize: 14, fontWeight: 500, color: P }}>{item.deal}</p>
                <p style={{ fontSize: 12, color: G }}>{item.client}</p>
              </div>
              <div className="flex items-center gap-3" style={{ textAlign: "right" }}>
                <p style={{ fontSize: 14, fontWeight: 700, color: P }}>{item.amount}</p>
                <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 9999, background: item.bgColor, color: item.textColor }}>{item.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
