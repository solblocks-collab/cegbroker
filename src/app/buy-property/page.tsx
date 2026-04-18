import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Home,
  Castle,
  Crown,
  Layers,
  Shield,
  TrendingUp,
  MapPin,
  CreditCard,
  Phone,
  Users,
  BarChart3,
  Star,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Buy Property in Dubai | CEG Group",
  description:
    "Find your dream property in Dubai. Apartments, villas, penthouses, and more. Starting from AED 500,000.",
};

export default function BuyPropertyPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ paddingTop: 128, paddingBottom: 56, background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
          <p style={{ color: "#f58c18", fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>
            chris elliott GROUP
          </p>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#101b2e" }}>
            Buy Property in
            <span style={{ color: "#f58c18" }}> Dubai</span>
          </h1>
          <p style={{ fontSize: 18, color: "#656565", maxWidth: 640, margin: "16px auto 0" }}>
            Simplifying your journey to buying a home in Dubai with expert
            guidance. Find your dream investment property for sale with
            world-class amenities and stunning architecture.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center" style={{ marginTop: 32 }}>
            <Link
              href="/contact"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#f58c18", color: "#fff", fontWeight: 600, fontSize: 14, padding: "12px 28px", borderRadius: 9999, textDecoration: "none" }}
            >
              <Phone size={16} /> Speak to an Expert
            </Link>
            <Link
              href="/free-investment-guide"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", color: "#101b2e", fontWeight: 600, fontSize: 14, padding: "12px 28px", borderRadius: 9999, border: "1px solid #f0f0f0", textDecoration: "none" }}
            >
              Free Investment Guide <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Property Types */}
      <section style={{ padding: "56px 0", background: "#f8f8f8" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ color: "#f58c18", fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>
              Dubai Properties for Sale
            </p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#101b2e" }}>
              Find Your Perfect Property
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Building2,
                type: "Apartment",
                desc: "Dubai apartments for sale, including studios and 1-2 bedroom units.",
                price: "Starting from AED 500,000",
              },
              {
                icon: Home,
                type: "Villa",
                desc: "Buy villa in Dubai, featuring modern designs and private pools.",
                price: "Starting from AED 1,500,000",
              },
              {
                icon: Castle,
                type: "Townhouse",
                desc: "Ideal for families looking for Dubai homes in vibrant communities.",
                price: "Starting from AED 1,200,000",
              },
              {
                icon: Crown,
                type: "Penthouse",
                desc: "Luxury apartments for sale in Dubai, offering breathtaking views.",
                price: "Starting from AED 5,000,000",
              },
              {
                icon: Layers,
                type: "Duplex",
                desc: "Multi-level layouts in prime locations across Dubai.",
                price: "Starting from AED 2,000,000",
              },
            ].map((property) => (
              <div
                key={property.type}
                style={{ borderRadius: 16, border: "1px solid #f0f0f0", background: "#fff", padding: 24 }}
              >
                <property.icon
                  size={32}
                  style={{ color: "#f58c18", marginBottom: 16 }}
                />
                <h3 style={{ fontSize: 20, fontWeight: 700, color: "#101b2e", marginBottom: 8 }}>
                  {property.type}
                </h3>
                <p style={{ color: "#656565", fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
                  {property.desc}
                </p>
                <p style={{ color: "#f58c18", fontWeight: 700, fontSize: 14 }}>
                  {property.price}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Buy */}
      <section style={{ padding: "56px 0", background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ color: "#f58c18", fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>
              Investment Benefits
            </p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#101b2e" }}>
              Why Buy Property in Dubai?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Shield,
                title: "Tax-Free Ownership",
                desc: "100% tax-free ownership and no capital gains tax on your investments.",
              },
              {
                icon: TrendingUp,
                title: "Attractive Returns",
                desc: "High rental yields with Dubai properties for sale in prime locations.",
              },
              {
                icon: CreditCard,
                title: "Residency Perks",
                desc: "Qualify for long-term residency through property investment.",
              },
              {
                icon: MapPin,
                title: "Prestigious Locations",
                desc: "Downtown Dubai, Dubai Marina, Palm Jumeirah, and more.",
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

      {/* Why Choose CEG */}
      <section style={{ padding: "56px 0", background: "#f8f8f8" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p style={{ color: "#f58c18", fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>
                Why Choose Us
              </p>
              <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#101b2e" }}>
                Why Choose chris elliott GROUP?
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 24, marginTop: 24 }}>
                {[
                  {
                    icon: Star,
                    title: "Dedicated Expertise",
                    desc: "Years of experience in Dubai's real estate market with deep local knowledge.",
                  },
                  {
                    icon: BarChart3,
                    title: "Exclusive Market Insights",
                    desc: "Access to off-plan deals and insider market intelligence for best investments.",
                  },
                  {
                    icon: Users,
                    title: "Tailored Property Matches",
                    desc: "Personalized property search based on your goals, budget, and lifestyle.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <item.icon
                      size={24}
                      style={{ color: "#f58c18", flexShrink: 0, marginTop: 4 }}
                    />
                    <div>
                      <h3 style={{ fontWeight: 700, color: "#101b2e", marginBottom: 4 }}>
                        {item.title}
                      </h3>
                      <p style={{ color: "#656565", fontSize: 14 }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: "#f8f8f8", border: "1px solid #f0f0f0", borderRadius: 16, padding: 32 }}>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: "#101b2e", marginBottom: 16 }}>
                Your Expert Team
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ borderBottom: "1px solid #f0f0f0", paddingBottom: 16 }}>
                  <p style={{ color: "#101b2e", fontWeight: 700 }}>Juhi Schmidl</p>
                  <p style={{ color: "#656565", fontSize: 14 }}>Head of Real Estate</p>
                </div>
                <div style={{ borderBottom: "1px solid #f0f0f0", paddingBottom: 16 }}>
                  <p style={{ color: "#101b2e", fontWeight: 700 }}>Maxim Stotskyi</p>
                  <p style={{ color: "#656565", fontSize: 14 }}>
                    Project Manager / Off-Plan Specialist
                  </p>
                </div>
                <a
                  href="https://wa.me/971505942726"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, background: "#f58c18", color: "#fff", fontWeight: 600, fontSize: 14, padding: "12px 28px", borderRadius: 9999, textDecoration: "none", width: "100%", marginTop: 16 }}
                >
                  <Phone size={16} /> WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "56px 0", background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#101b2e" }}>
            Let&apos;s Find Your Dream Home in Dubai!
          </h2>
          <p style={{ fontSize: 18, color: "#656565", maxWidth: 640, margin: "16px auto 32px" }}>
            Contact our team today for personalized property recommendations and
            expert investment guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#f58c18", color: "#fff", fontWeight: 600, fontSize: 16, padding: "12px 28px", borderRadius: 9999, textDecoration: "none" }}
            >
              Schedule a Viewing <ArrowRight size={18} />
            </Link>
            <Link
              href="/free-investment-guide"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", color: "#101b2e", fontWeight: 600, fontSize: 16, padding: "12px 28px", borderRadius: 9999, border: "1px solid #f0f0f0", textDecoration: "none" }}
            >
              Download Free Guide <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
