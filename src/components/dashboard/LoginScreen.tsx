"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle, Lock } from "lucide-react";
import { P, A, G } from "@/lib/constants";

export default function LoginScreen({ onLogin }: { onLogin: (name: string) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onLogin(email.split("@")[0]);
    } else {
      setError("Please enter your email and password.");
    }
  };

  return (
    <div style={{ background: "#f8f8f8", minHeight: "100vh", paddingTop: 80, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: "100%", maxWidth: 440, padding: "0 24px" }}>
        <div style={{ background: "#fff", border: "1px solid #f0f0f0", borderRadius: 20, padding: 40, boxShadow: "0 8px 30px rgba(0,0,0,0.06)" }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div className="flex items-center justify-center" style={{ width: 56, height: 56, borderRadius: 16, background: "rgba(245,140,24,0.1)", margin: "0 auto 16px" }}>
              <Lock size={24} style={{ color: A }} />
            </div>
            <h1 style={{ fontSize: 24, fontWeight: 700, color: P, marginBottom: 8 }}>Broker Login</h1>
            <p style={{ fontSize: 14, color: G, lineHeight: 1.6 }}>Access your deal marketplace, ROI data, and sales tools.</p>
          </div>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: P, marginBottom: 6 }}>Email Address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full"
                style={{ border: "1px solid #f0f0f0", borderRadius: 10, padding: "12px 16px", fontSize: 14, color: P, background: "#fafafa", outline: "none", width: "100%", boxSizing: "border-box" }}
                placeholder="you@company.com" />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: P, marginBottom: 6 }}>Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full"
                style={{ border: "1px solid #f0f0f0", borderRadius: 10, padding: "12px 16px", fontSize: 14, color: P, background: "#fafafa", outline: "none", width: "100%", boxSizing: "border-box" }}
                placeholder="Enter your password" />
            </div>
            {error && <p style={{ fontSize: 13, color: "#dc2626", textAlign: "center" }}>{error}</p>}
            <button type="submit" style={{ background: A, color: "#fff", border: "none", borderRadius: 9999, padding: "14px 28px", fontSize: 15, fontWeight: 600, cursor: "pointer", width: "100%", marginTop: 4 }}>
              Log In
            </button>
          </form>
          <div style={{ marginTop: 24, paddingTop: 20, borderTop: "1px solid #f0f0f0", textAlign: "center" }}>
            <p style={{ fontSize: 13, color: G, marginBottom: 12 }}>Don&apos;t have an account yet?</p>
            <Link href="/apply" className="inline-flex items-center gap-2" style={{ fontSize: 14, fontWeight: 600, color: A, textDecoration: "none" }}>
              Apply as Broker <ArrowRight size={14} />
            </Link>
          </div>
        </div>
        <div className="flex items-center justify-center gap-6" style={{ marginTop: 24 }}>
          {["127 Active Deals", "400+ Developers", "50% Commission"].map((badge) => (
            <div key={badge} className="flex items-center gap-2">
              <CheckCircle size={12} style={{ color: "#16a34a" }} />
              <span style={{ fontSize: 12, color: G }}>{badge}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
