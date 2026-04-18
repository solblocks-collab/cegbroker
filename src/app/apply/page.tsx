"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Building2,
  CheckCircle,
  DollarSign,
  Globe,
  Shield,
  Users,
} from "lucide-react";

const P = "#101b2e";
const A = "#f58c18";
const G = "#656565";

export default function Apply() {
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("firstName") as string;
    if (!name) return;
    localStorage.setItem("ceg_broker_logged_in", "true");
    localStorage.setItem("ceg_broker_name", `${formData.get("firstName")} ${formData.get("lastName")}`);
    setSubmitted(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 2500);
  };

  return (
    <>
      {/* Hero */}
      <section style={{ paddingTop: 128, paddingBottom: 56, background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ maxWidth: 672, margin: "0 auto", textAlign: "center" }}>
            <div
              className="inline-flex items-center gap-2"
              style={{
                background: "rgba(245,140,24,0.05)",
                border: "1px solid rgba(245,140,24,0.2)",
                borderRadius: 9999,
                padding: "8px 16px",
                marginBottom: 24,
              }}
            >
              <Users size={14} style={{ color: A }} />
              <span style={{ color: A, fontSize: 14, fontWeight: 600 }}>
                Broker Partner Program
              </span>
            </div>
            <h1
              style={{
                fontSize: 48,
                fontWeight: 800,
                color: P,
                lineHeight: 1.1,
                marginBottom: 16,
                letterSpacing: "-0.02em",
              }}
            >
              Apply as a Broker Partner
            </h1>
            <p style={{ color: G, fontSize: 18, lineHeight: 1.7 }}>
              Get full access to our deal marketplace, market intelligence, and sales tools.
              Start earning 50% commission on Dubai real estate, no upfront cost.
            </p>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section style={{ padding: "56px 0", background: "#f8f8f8" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <div
              style={{
                background: "#fff",
                border: "1px solid #f0f0f0",
                borderRadius: 16,
                padding: 32,
              }}
            >
              {submitted ? (
                <div style={{ textAlign: "center", padding: "40px 0" }}>
                  <div className="flex items-center justify-center" style={{ width: 64, height: 64, borderRadius: "50%", background: "#f0fdf4", margin: "0 auto 20px" }}>
                    <CheckCircle size={32} style={{ color: "#16a34a" }} />
                  </div>
                  <h2 style={{ fontSize: 24, fontWeight: 700, color: P, marginBottom: 8 }}>
                    Application Submitted!
                  </h2>
                  <p style={{ fontSize: 16, color: G, lineHeight: 1.7, marginBottom: 8 }}>
                    Welcome aboard! Redirecting you to your broker dashboard...
                  </p>
                  <div style={{ width: 40, height: 4, borderRadius: 2, background: "#f0f0f0", margin: "16px auto", overflow: "hidden" }}>
                    <div style={{ width: "100%", height: "100%", background: A, animation: "loading 2.5s linear" }} />
                  </div>
                  <style>{`@keyframes loading { from { width: 0% } to { width: 100% } }`}</style>
                </div>
              ) : (
                <>
                  <h2 style={{ fontSize: 20, fontWeight: 700, color: P, marginBottom: 24 }}>
                    Broker Application
                  </h2>
                  <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label
                          className="block"
                          style={{ fontSize: 14, fontWeight: 500, color: P, marginBottom: 6 }}
                        >
                          First Name
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          required
                          className="w-full"
                          style={{
                            border: "1px solid #f0f0f0",
                            borderRadius: 8,
                            padding: "10px 16px",
                            fontSize: 14,
                            color: P,
                            background: "#fff",
                            outline: "none",
                          }}
                          placeholder="John"
                        />
                      </div>
                      <div>
                        <label
                          className="block"
                          style={{ fontSize: 14, fontWeight: 500, color: P, marginBottom: 6 }}
                        >
                          Last Name
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          required
                          className="w-full"
                          style={{
                            border: "1px solid #f0f0f0",
                            borderRadius: 8,
                            padding: "10px 16px",
                            fontSize: 14,
                            color: P,
                            background: "#fff",
                            outline: "none",
                          }}
                          placeholder="Doe"
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        className="block"
                        style={{ fontSize: 14, fontWeight: 500, color: P, marginBottom: 6 }}
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        className="w-full"
                        style={{
                          border: "1px solid #f0f0f0",
                          borderRadius: 8,
                          padding: "10px 16px",
                          fontSize: 14,
                          color: P,
                          background: "#fff",
                          outline: "none",
                        }}
                        placeholder="john@company.com"
                      />
                    </div>
                    <div>
                      <label
                        className="block"
                        style={{ fontSize: 14, fontWeight: 500, color: P, marginBottom: 6 }}
                      >
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        className="w-full"
                        style={{
                          border: "1px solid #f0f0f0",
                          borderRadius: 8,
                          padding: "10px 16px",
                          fontSize: 14,
                          color: P,
                          background: "#fff",
                          outline: "none",
                        }}
                        placeholder="+49 123 456 7890"
                      />
                    </div>
                    <div>
                      <label
                        className="block"
                        style={{ fontSize: 14, fontWeight: 500, color: P, marginBottom: 6 }}
                      >
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="company"
                        className="w-full"
                        style={{
                          border: "1px solid #f0f0f0",
                          borderRadius: 8,
                          padding: "10px 16px",
                          fontSize: 14,
                          color: P,
                          background: "#fff",
                          outline: "none",
                        }}
                        placeholder="Your company (optional)"
                      />
                    </div>
                    <div>
                      <label
                        className="block"
                        style={{ fontSize: 14, fontWeight: 500, color: P, marginBottom: 6 }}
                      >
                        Country
                      </label>
                      <select
                        name="country"
                        className="w-full"
                        style={{
                          border: "1px solid #f0f0f0",
                          borderRadius: 8,
                          padding: "10px 16px",
                          fontSize: 14,
                          color: P,
                          background: "#fff",
                          outline: "none",
                          appearance: "none" as const,
                        }}
                      >
                        <option value="">Select your country</option>
                        <option value="DE">Germany</option>
                        <option value="AT">Austria</option>
                        <option value="CH">Switzerland</option>
                        <option value="UK">United Kingdom</option>
                        <option value="US">United States</option>
                        <option value="AE">UAE</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label
                        className="block"
                        style={{ fontSize: 14, fontWeight: 500, color: P, marginBottom: 6 }}
                      >
                        How did you hear about us?
                      </label>
                      <select
                        name="source"
                        className="w-full"
                        style={{
                          border: "1px solid #f0f0f0",
                          borderRadius: 8,
                          padding: "10px 16px",
                          fontSize: 14,
                          color: P,
                          background: "#fff",
                          outline: "none",
                          appearance: "none" as const,
                        }}
                      >
                        <option value="">Select</option>
                        <option value="webinar">Invest Talks Webinar</option>
                        <option value="social">Social Media</option>
                        <option value="referral">Referral</option>
                        <option value="search">Google Search</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label
                        className="block"
                        style={{ fontSize: 14, fontWeight: 500, color: P, marginBottom: 6 }}
                      >
                        Tell us about your experience
                      </label>
                      <textarea
                        name="experience"
                        rows={4}
                        className="w-full"
                        style={{
                          border: "1px solid #f0f0f0",
                          borderRadius: 8,
                          padding: "10px 16px",
                          fontSize: 14,
                          color: P,
                          background: "#fff",
                          outline: "none",
                          resize: "none",
                        }}
                        placeholder="Brief description of your real estate or sales experience..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2"
                      style={{
                        background: A,
                        color: "#fff",
                        border: "none",
                        borderRadius: 9999,
                        padding: "14px 28px",
                        fontSize: 16,
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      Submit Application <ArrowRight size={18} />
                    </button>
                    <p style={{ fontSize: 12, color: G, textAlign: "center" }}>
                      We review applications within 48 hours. No upfront fees required.
                    </p>
                  </form>
                </>
              )}
            </div>

            {/* Benefits Sidebar */}
            <div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: P, marginBottom: 24 }}>
                What You Get
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 40 }}>
                {[
                  {
                    icon: DollarSign,
                    title: "50% Commission Split",
                    desc: "Earn half of the commission on every deal you close. No caps, no limits.",
                  },
                  {
                    icon: Building2,
                    title: "Live Deal Marketplace",
                    desc: "Access hundreds of properties from 400+ developers. Updated daily with ROI data.",
                  },
                  {
                    icon: Globe,
                    title: "Sell From Anywhere",
                    desc: "Your clients can be anywhere in the world. We handle everything on the ground in Dubai.",
                  },
                  {
                    icon: Shield,
                    title: "Full Back-Office Support",
                    desc: "Legal, documentation, property viewings, and after-sales, all handled by our team.",
                  },
                ].map((benefit) => (
                  <div key={benefit.title} className="flex gap-4">
                    <div
                      className="flex items-center justify-center shrink-0"
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 8,
                        background: "rgba(245,140,24,0.05)",
                      }}
                    >
                      <benefit.icon size={20} style={{ color: A }} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: 14, fontWeight: 700, color: P, marginBottom: 4 }}>
                        {benefit.title}
                      </h4>
                      <p style={{ fontSize: 14, color: G, lineHeight: 1.7 }}>
                        {benefit.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ background: P, borderRadius: 16, padding: 24, color: "#fff" }}>
                <h4 style={{ fontWeight: 700, marginBottom: 12 }}>Quick Facts</h4>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {[
                    "No upfront cost or monthly fees",
                    "Dashboard access within 48 hours",
                    "Dedicated partner manager",
                    "Weekly market updates and deal alerts",
                    "Ready-made sales materials included",
                  ].map((fact) => (
                    <div key={fact} className="flex items-center gap-2">
                      <CheckCircle size={14} className="shrink-0" style={{ color: A }} />
                      <p style={{ fontSize: 14, color: "rgba(255,255,255,0.8)" }}>{fact}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
