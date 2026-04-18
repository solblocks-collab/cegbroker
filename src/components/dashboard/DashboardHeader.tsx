import { Bell, MessageSquare } from "lucide-react";
import { P, A, G } from "@/lib/constants";

export default function DashboardHeader({ brokerName }: { brokerName: string }) {
  return (
    <div style={{ background: "#fff", borderBottom: "1px solid #f0f0f0" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "24px 24px" }}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: P }}>Broker Dashboard</h1>
            <p style={{ color: G, fontSize: 14, marginTop: 4 }}>
              Welcome back{brokerName ? `, ${brokerName}` : ""}. Here&apos;s your latest deals and market data.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="inline-flex items-center gap-2" style={{ background: "#f8f8f8", border: "1px solid #f0f0f0", color: G, padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: "pointer" }}>
              <Bell size={16} /> 3 Alerts
            </button>
            <button className="inline-flex items-center gap-2" style={{ background: A, color: "#fff", padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer", border: "none" }}>
              <MessageSquare size={16} /> Submit Deal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
