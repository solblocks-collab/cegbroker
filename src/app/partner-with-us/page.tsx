import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Percent,
  Globe,
  Megaphone,
  Briefcase,
  Shield,
  TrendingUp,
  Home,
  Users,
  DollarSign,
  Phone,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Partner With Us | CEG Group",
  description:
    "Earn 50% commission on every successful referral. Partner with Dubai's award-winning real estate brokerage.",
};

export default function PartnerWithUsPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ paddingTop: 128, paddingBottom: 56, background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
          <p style={{ color: "#f58c18", fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>
            Partnership Program
          </p>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#101b2e" }}>
            Partner With <span style={{ color: "#f58c18" }}>CEG Group</span>
          </h1>
          <p style={{ color: "#656565", fontSize: 18, maxWidth: 640, margin: "16px auto 0" }}>
            Earn 50% commission on every successful referral. We handle
            everything on-site - you focus on your clients.
          </p>
          <div style={{ marginTop: 32 }}>
            <Link
              href="/contact"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#f58c18", color: "#fff", fontWeight: 600, fontSize: 16, padding: "12px 28px", borderRadius: 9999, textDecoration: "none" }}
            >
              <Phone size={16} /> Become a Partner
            </Link>
          </div>
        </div>
      </section>

      {/* Commission Highlight */}
      <section style={{ padding: "56px 0", background: "#f8f8f8" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ background: "linear-gradient(to right, rgba(245,140,24,0.1), transparent)", border: "1px solid #f0f0f0", borderRadius: 16, padding: "32px 48px", textAlign: "center" }}>
            <Percent
              size={48}
              style={{ color: "#f58c18", margin: "0 auto 16px" }}
            />
            <h2 style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 700, color: "#101b2e", marginBottom: 16 }}>
              50/50 Split
            </h2>
            <p style={{ color: "#656565", fontSize: 18, maxWidth: 560, margin: "0 auto" }}>
              Earn 50% commission on every successful referral. A straightforward,
              transparent partnership model.
            </p>
          </div>
        </div>
      </section>

      {/* Partner Benefits */}
      <section style={{ padding: "56px 0", background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ color: "#f58c18", fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>
              Partner Benefits
            </p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#101b2e" }}>
              Why Partner With Us
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Home,
                title: "Exclusive Property Deals",
                desc: "Access to exclusive deals in prime Dubai locations including Downtown, Marina, and Palm Jumeirah.",
              },
              {
                icon: Megaphone,
                title: "Marketing Support",
                desc: "Professional marketing materials and promotional support to help you close deals.",
              },
              {
                icon: Briefcase,
                title: "Full On-Site Service",
                desc: "We handle everything on-site - viewings, paperwork, transactions. You focus on your clients.",
              },
              {
                icon: Users,
                title: "Network & Expertise",
                desc: "Leverage our established local connections and years of Dubai real estate experience.",
              },
              {
                icon: Globe,
                title: "International Reach",
                desc: "Connect with a global network of investors and property seekers.",
              },
              {
                icon: Shield,
                title: "Trusted Brand",
                desc: "Partner with the award-winning Best Property Broker of the Year 2025.",
              },
            ].map((benefit) => (
              <div
                key={benefit.title}
                style={{ borderRadius: 16, border: "1px solid #f0f0f0", background: "#fff", padding: 24 }}
              >
                <benefit.icon
                  size={28}
                  style={{ color: "#f58c18", marginBottom: 16 }}
                />
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "#101b2e", marginBottom: 8 }}>
                  {benefit.title}
                </h3>
                <p style={{ color: "#656565", fontSize: 14, lineHeight: 1.7 }}>
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Benefits */}
      <section style={{ padding: "56px 0", background: "#f8f8f8" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ color: "#f58c18", fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>
              For Your Clients
            </p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#101b2e" }}>
              What Your Clients Get
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: DollarSign,
                title: "0% Tax Benefits",
                desc: "No tax on investment profits - maximizing returns for your clients.",
              },
              {
                icon: Shield,
                title: "100% Foreign Ownership",
                desc: "Full property control with complete foreign ownership rights.",
              },
              {
                icon: TrendingUp,
                title: "Up to 55% Value Growth",
                desc: "Access to properties with significant potential value increases.",
              },
            ].map((benefit) => (
              <div
                key={benefit.title}
                style={{ borderRadius: 16, border: "1px solid #f0f0f0", background: "#fff", padding: 24, textAlign: "center" }}
              >
                <benefit.icon
                  size={32}
                  style={{ color: "#f58c18", margin: "0 auto 16px" }}
                />
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "#101b2e", marginBottom: 8 }}>
                  {benefit.title}
                </h3>
                <p style={{ color: "#656565", fontSize: 14 }}>{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "56px 0", background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#101b2e" }}>
            Ready to Partner?
          </h2>
          <p style={{ color: "#656565", fontSize: 18, maxWidth: 640, margin: "16px auto 32px" }}>
            Schedule a free consultation to learn more about our partnership
            program and how we can grow together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#f58c18", color: "#fff", fontWeight: 600, fontSize: 16, padding: "12px 28px", borderRadius: 9999, textDecoration: "none" }}
            >
              Start Partnership <ArrowRight size={18} />
            </Link>
            <Link
              href="/free-investment-guide"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", color: "#101b2e", fontWeight: 600, fontSize: 16, padding: "12px 28px", borderRadius: 9999, border: "1px solid #f0f0f0", textDecoration: "none" }}
            >
              Get Investment Guide <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
