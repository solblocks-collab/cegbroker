import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Shield,
  TrendingUp,
  Globe,
  Building2,
  DollarSign,
  Lock,
  FileText,
  Users,
  Briefcase,
  Landmark,
  Plane,
  CreditCard,
  Home,
  BarChart3,
  Zap,
  Phone,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Business Setup in Dubai | CEG Group",
  description:
    "Establish your business in Dubai with ease. Company formation, visa, licensing, and more.",
};

export default function BusinessSetupPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ paddingTop: 128, paddingBottom: 56, background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
          <p style={{ color: "#f58c18", fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>
            Business Setup
          </p>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#101b2e" }}>
            Establish Your Business in Dubai
            <br />
            <span style={{ color: "#f58c18" }}>With Ease</span>
          </h1>
          <p style={{ fontSize: 18, color: "#656565", maxWidth: 640, margin: "16px auto 0" }}>
            Comprehensive solutions for company formation, visa, and more.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center" style={{ marginTop: 32 }}>
            <Link
              href="/contact"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#f58c18", color: "#fff", fontWeight: 600, fontSize: 14, padding: "12px 28px", borderRadius: 9999, textDecoration: "none" }}
            >
              <Phone size={16} /> Free Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section style={{ padding: "56px 0", background: "#f8f8f8" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: "Hassle-Free Setup",
                desc: "We handle all the paperwork and processes so you can focus on your business.",
              },
              {
                icon: Phone,
                title: "Quick Support",
                desc: "Responsive team available to assist you at every step of the journey.",
              },
              {
                icon: Shield,
                title: "100% Expert Guidance",
                desc: "Experienced professionals ensure compliance and optimal business structure.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                style={{ borderRadius: 16, border: "1px solid #f0f0f0", background: "#fff", padding: 24, textAlign: "center" }}
              >
                <feature.icon
                  size={36}
                  style={{ color: "#f58c18", margin: "0 auto 16px" }}
                />
                <h3 style={{ fontSize: 18, fontWeight: 700, color: "#101b2e", marginBottom: 8 }}>
                  {feature.title}
                </h3>
                <p style={{ color: "#656565", fontSize: 14 }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Dubai */}
      <section style={{ padding: "56px 0", background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ color: "#f58c18", fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>
              Why Dubai
            </p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#101b2e" }}>
              The Ideal Business Destination
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: DollarSign,
                title: "0% Tax Burden, 100% Ownership",
                desc: "Income, corporate, and capital tax exemptions with full foreign ownership.",
              },
              {
                icon: TrendingUp,
                title: "Fast-Growing Economy",
                desc: "Growth opportunities in trade, tourism, and technology sectors.",
              },
              {
                icon: Briefcase,
                title: "Competitive Operating Costs",
                desc: "Low office space costs and business fees compared to other global hubs.",
              },
              {
                icon: Globe,
                title: "Optimal Strategic Location",
                desc: "Access to Europe, Asia, and Africa markets from one central hub.",
              },
              {
                icon: Building2,
                title: "World-Class Infrastructure",
                desc: "Modern airports, seaports, and transport networks supporting global trade.",
              },
              {
                icon: Lock,
                title: "Security & Stability",
                desc: "Political stability and safety for business operations and investments.",
              },
            ].map((item) => (
              <div
                key={item.title}
                style={{ borderRadius: 16, border: "1px solid #f0f0f0", background: "#fff", padding: 24 }}
              >
                <item.icon
                  size={28}
                  style={{ color: "#f58c18", marginBottom: 12 }}
                />
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "#101b2e", marginBottom: 8 }}>
                  {item.title}
                </h3>
                <p style={{ color: "#656565", fontSize: 14, lineHeight: 1.7 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section style={{ padding: "56px 0", background: "#f8f8f8" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ color: "#f58c18", fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>
              Our Services
            </p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#101b2e" }}>
              What We Offer
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { icon: FileText, label: "License Services" },
              { icon: Landmark, label: "Public Services" },
              { icon: Users, label: "Visa Services" },
              { icon: Plane, label: "Relocation Services" },
              { icon: CreditCard, label: "Open Bank Account" },
              { icon: Building2, label: "Business Formation" },
              { icon: Globe, label: "GCC Services" },
              { icon: Briefcase, label: "PRO Services" },
              { icon: Home, label: "Real Estate Services" },
              { icon: BarChart3, label: "Investment Services" },
            ].map((service) => (
              <div
                key={service.label}
                style={{ background: "#f8f8f8", border: "1px solid #f0f0f0", borderRadius: 16, padding: 16, textAlign: "center" }}
              >
                <service.icon
                  size={24}
                  style={{ color: "#f58c18", margin: "0 auto 8px" }}
                />
                <p style={{ color: "#101b2e", fontSize: 12, fontWeight: 600 }}>
                  {service.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Zones */}
      <section style={{ padding: "56px 0", background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ color: "#f58c18", fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>
              Business Zones
            </p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#101b2e" }}>
              Choose Your Setup
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Free Zones",
                desc: "100% foreign ownership, tax exemptions, and seamless logistics. Ideal for international businesses and startups.",
                features: [
                  "100% Foreign Ownership",
                  "Tax Exemptions",
                  "Easy Setup Process",
                ],
              },
              {
                title: "Mainland",
                desc: "Full market access and operational flexibility across the UAE. Trade directly with the local market.",
                features: [
                  "Full Market Access",
                  "Government Contracts",
                  "Operational Flexibility",
                ],
              },
              {
                title: "Offshore Company",
                desc: "Global market access, asset protection, and confidentiality. Perfect for holding companies and international trade.",
                features: [
                  "Asset Protection",
                  "Confidentiality",
                  "Global Market Access",
                ],
              },
            ].map((zone) => (
              <div
                key={zone.title}
                style={{ borderRadius: 16, border: "1px solid #f0f0f0", background: "#fff", padding: 24 }}
              >
                <h3 style={{ fontSize: 20, fontWeight: 700, color: "#f58c18", marginBottom: 12 }}>
                  {zone.title}
                </h3>
                <p style={{ color: "#656565", fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
                  {zone.desc}
                </p>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                  {zone.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2"
                      style={{ color: "#656565", fontSize: 14 }}
                    >
                      <Shield size={14} style={{ color: "#f58c18" }} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "56px 0", background: "#f8f8f8" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#101b2e" }}>
            Ready to Start Your Business?
          </h2>
          <p style={{ fontSize: 18, color: "#656565", maxWidth: 640, margin: "16px auto 32px" }}>
            Get expert consultation on the best business setup option for your
            needs. Free consultation available.
          </p>
          <Link
            href="/contact"
            style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#f58c18", color: "#fff", fontWeight: 600, fontSize: 16, padding: "12px 28px", borderRadius: 9999, textDecoration: "none" }}
          >
            Book Free Consultation <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
