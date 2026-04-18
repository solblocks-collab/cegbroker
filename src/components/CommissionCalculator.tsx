"use client";

import { useState } from "react";
import { DollarSign, Calculator, ArrowRight } from "lucide-react";
import Link from "next/link";

const P = "#101b2e";
const A = "#f58c18";
const G = "#656565";
const BD = "#f0f0f0";

const COMMISSION_RATE = 0.50; // 50% split

function formatAED(value: number) {
  return "AED " + value.toLocaleString("en-US", { maximumFractionDigits: 0 });
}

export default function CommissionCalculator() {
  const [propertyPrice, setPropertyPrice] = useState(2000000);
  const [commissionPercent, setCommissionPercent] = useState(5);

  const totalCommission = propertyPrice * (commissionPercent / 100);
  const yourEarnings = totalCommission * COMMISSION_RATE;

  return (
    <div style={{ width: "100%" }}>
      {/* Property Price */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <label style={{ fontSize: 13, fontWeight: 600, color: P }}>Property Price</label>
          <span style={{ fontSize: 14, fontWeight: 700, color: A }}>{formatAED(propertyPrice)}</span>
        </div>
        <input
          type="range"
          min={500000}
          max={20000000}
          step={100000}
          value={propertyPrice}
          onChange={(e) => setPropertyPrice(Number(e.target.value))}
          style={{ width: "100%", accentColor: A, cursor: "pointer" }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: G, marginTop: 2 }}>
          <span>AED 500K</span>
          <span>AED 20M</span>
        </div>
      </div>

      {/* Commission Percentage */}
      <div style={{ marginBottom: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <label style={{ fontSize: 13, fontWeight: 600, color: P }}>Developer Commission</label>
          <span style={{ fontSize: 14, fontWeight: 700, color: A }}>{commissionPercent}%</span>
        </div>
        <input
          type="range"
          min={2}
          max={10}
          step={0.5}
          value={commissionPercent}
          onChange={(e) => setCommissionPercent(Number(e.target.value))}
          style={{ width: "100%", accentColor: A, cursor: "pointer" }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: G, marginTop: 2 }}>
          <span>2%</span>
          <span>10%</span>
        </div>
      </div>

      {/* Compact Results */}
      <div style={{ background: "#f8f8f8", borderRadius: 10, padding: 14, marginBottom: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8, paddingBottom: 8, borderBottom: `1px solid ${BD}` }}>
          <span style={{ fontSize: 12, color: G }}>Total Commission</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: P }}>{formatAED(totalCommission)}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: P }}>
            <DollarSign size={13} style={{ display: "inline", verticalAlign: "middle", color: A }} /> Your Earnings (50%)
          </span>
          <span style={{ fontSize: 20, fontWeight: 700, color: A }}>{formatAED(yourEarnings)}</span>
        </div>
      </div>

      <Link href="/apply" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "12px 20px", background: A, color: "#fff", fontWeight: 600, fontSize: 14, borderRadius: 9999, textDecoration: "none", width: "100%" }}>
        Start Earning Now <ArrowRight size={15} />
      </Link>
    </div>
  );
}
