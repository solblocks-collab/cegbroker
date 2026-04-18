import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Golden Visa Through Real Estate | The Complete Broker's Guide 2026 | CEG Broker",
  description: "How to help clients get UAE Golden Visa through property investment: AED 2M threshold, eligible properties, application process, and proven pitch strategies for brokers.",
  keywords: "UAE Golden Visa real estate, Dubai Golden Visa property, AED 2 million visa, 10 year UAE residency, broker guide Golden Visa, Dubai property residency",
};

const P = "#101b2e";
const A = "#f58c18";
const G = "#656565";

export default function GoldenVisaGuide() {
  return (
    <article style={{ paddingTop: 100, background: "#fff" }}>
      {/* Header */}
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "40px 24px 0" }}>
        <Link href="/blog" className="inline-flex items-center gap-2" style={{ fontSize: 13, fontWeight: 600, color: A, textDecoration: "none", marginBottom: 24, display: "inline-flex" }}>
          <ArrowLeft size={14} /> Back to Insights
        </Link>
        <div className="flex items-center gap-3" style={{ marginBottom: 16 }}>
          <span style={{ fontSize: 11, fontWeight: 600, color: "#d97706", background: "#fffbeb", padding: "4px 12px", borderRadius: 9999 }}>Investment Strategy</span>
          <span style={{ fontSize: 13, color: G }}>Mar 24, 2026</span>
          <span style={{ fontSize: 13, color: G }}>10 min read</span>
        </div>
        <h1 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, color: P, lineHeight: 1.15, marginBottom: 16 }}>
          Golden Visa: The Broker&apos;s Complete Guide
        </h1>
        <p style={{ fontSize: 18, color: G, lineHeight: 1.7, marginBottom: 40 }}>
          The UAE Golden Visa is one of the most powerful closing tools in your arsenal. Clients who weren&apos;t planning to buy suddenly consider it when residency is on the table. Here&apos;s everything you need to know to pitch it with confidence.
        </p>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 24px 64px" }}>
        <div style={{ borderTop: "1px solid #f0f0f0", paddingTop: 40 }}>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: P, marginBottom: 12 }}>
            What Is the UAE Golden Visa?
          </h2>
          <p style={{ fontSize: 16, color: G, lineHeight: 1.8, marginBottom: 24 }}>
            The UAE Golden Visa grants <strong style={{ color: P }}>10-year renewable residency</strong> to foreign investors, entrepreneurs, professionals, and their families. For real estate investors, the path is straightforward: purchase property worth AED 2 million or more, and you qualify.
          </p>
          <p style={{ fontSize: 16, color: G, lineHeight: 1.8, marginBottom: 32 }}>
            Unlike standard UAE residence visas that require employer sponsorship or business setup, the Golden Visa through property is self-sponsored. The investor doesn&apos;t need to live in the UAE full-time, making it ideal for European, Asian, and North American clients who want a UAE base without relocating permanently.
          </p>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: P, marginBottom: 12 }}>
            The AED 2 Million Threshold: What Counts
          </h2>
          <p style={{ fontSize: 16, color: G, lineHeight: 1.8, marginBottom: 16 }}>
            Understanding what qualifies is critical for positioning deals correctly:
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 32 }}>
            {[
              "Property must be valued at AED 2,000,000 or above at the time of purchase",
              "Off-plan properties qualify if the total contract value meets the threshold",
              "Multiple properties can be combined to reach AED 2M (portfolio route)",
              "Mortgaged properties qualify, the full value counts, not just equity",
              "Both residential and commercial properties are eligible",
              "Jointly owned property qualifies if each owner's share meets AED 2M. Note: spouses can apply jointly with one as the primary holder",
            ].map((item) => (
              <div key={item} className="flex gap-3 items-start">
                <CheckCircle size={18} style={{ color: "#16a34a", marginTop: 2, flexShrink: 0 }} />
                <p style={{ fontSize: 15, color: G, lineHeight: 1.7 }}>{item}</p>
              </div>
            ))}
          </div>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: P, marginBottom: 12 }}>
            Best Properties to Pitch for Golden Visa
          </h2>
          <p style={{ fontSize: 16, color: G, lineHeight: 1.8, marginBottom: 24 }}>
            Not all AED 2M+ properties are equal from a Golden Visa perspective. The best picks combine visa eligibility with strong investment fundamentals:
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 32 }}>
            {[
              {
                title: "Downtown Dubai 2BR: AED 2.2M–3.5M",
                desc: "Premium address, strong rental demand (5.5% yield), excellent resale liquidity. The \"safe bet\" for clients who want prestige + returns.",
              },
              {
                title: "Dubai Marina 2BR: AED 2.0M–2.8M",
                desc: "Just crosses the threshold at entry level. Waterfront lifestyle, 6.0% yield, and strong Airbnb potential if client wants to use it part-time.",
              },
              {
                title: "Creek Harbour 2–3BR: AED 2.0M–2.5M",
                desc: "Emerging area with 5.8% yield and 7% YoY price appreciation. Growth story + visa = compelling pitch for value-conscious investors.",
              },
              {
                title: "Palm Jumeirah 1–2BR: AED 2.5M–4.5M",
                desc: "Lifestyle play. Lower yield (5.3%) but unmatched brand value. Perfect for clients who want personal use + residency + asset appreciation.",
              },
            ].map((prop) => (
              <div key={prop.title} style={{ border: "1px solid #f0f0f0", borderRadius: 12, padding: 20 }}>
                <h4 style={{ fontSize: 15, fontWeight: 700, color: P, marginBottom: 4 }}>{prop.title}</h4>
                <p style={{ fontSize: 14, color: G, lineHeight: 1.7 }}>{prop.desc}</p>
              </div>
            ))}
          </div>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: P, marginBottom: 12 }}>
            The Application Process: Step by Step
          </h2>
          <p style={{ fontSize: 16, color: G, lineHeight: 1.8, marginBottom: 16 }}>
            Knowing the process lets you set expectations and remove friction from the sale:
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 0, marginBottom: 32 }}>
            {[
              { step: "1", title: "Complete property purchase", desc: "Title deed issued by Dubai Land Department (DLD). For off-plan, the Oqood certificate suffices." },
              { step: "2", title: "Obtain DLD letter", desc: "Request a \"To Whom It May Concern\" letter from DLD confirming ownership and property value. Takes 3–5 business days." },
              { step: "3", title: "Apply through ICP or GDRFA", desc: "Submit application via the Federal Authority for Identity (ICP) portal or General Directorate of Residency (GDRFA). Processing time: 4–8 weeks." },
              { step: "4", title: "Medical + Emirates ID", desc: "Complete medical fitness test and biometrics for Emirates ID. Family members can be sponsored under the same visa." },
              { step: "5", title: "Visa stamped", desc: "10-year Golden Visa stamped in passport. Renewable as long as property ownership is maintained." },
            ].map((s) => (
              <div key={s.step} className="flex gap-4" style={{ padding: "16px 0", borderBottom: "1px solid #f0f0f0" }}>
                <div className="flex items-center justify-center shrink-0" style={{ width: 36, height: 36, borderRadius: "50%", background: A, color: "#fff", fontSize: 14, fontWeight: 700 }}>
                  {s.step}
                </div>
                <div>
                  <h4 style={{ fontSize: 15, fontWeight: 700, color: P, marginBottom: 2 }}>{s.title}</h4>
                  <p style={{ fontSize: 14, color: G, lineHeight: 1.6 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 style={{ fontSize: 24, fontWeight: 700, color: P, marginBottom: 12 }}>
            How to Pitch Golden Visa to Clients
          </h2>
          <p style={{ fontSize: 16, color: G, lineHeight: 1.8, marginBottom: 24 }}>
            The Golden Visa isn&apos;t just a perk, it&apos;s a deal accelerator. Here are proven angles that convert:
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
            {[
              "\"You're not just buying property, you're buying a 10-year gateway to the UAE.\" Frame it as lifestyle + investment, not just bricks and mortar.",
              "\"Your family gets residency too.\" Spouse and children are included. For clients with kids approaching university age, this is enormous.",
              "\"Zero income tax on rental earnings.\" Combine the visa pitch with Dubai's 0% income tax to show total net return vs their home market.",
              "\"You don't have to live here.\" Remove the relocation objection immediately. The visa doesn't require permanent residency.",
              "\"The AED 2M threshold has remained stable, but market conditions may change, acting now gives clients certainty.\" Frame the current threshold as a known quantity versus future unknowns.",
            ].map((tip) => (
              <div key={tip} className="flex gap-3" style={{ background: "#fffbeb", border: "1px solid #fef3c7", borderRadius: 10, padding: 16 }}>
                <ArrowRight size={16} style={{ color: "#d97706", marginTop: 3, flexShrink: 0 }} />
                <p style={{ fontSize: 14, color: G, lineHeight: 1.7 }}>{tip}</p>
              </div>
            ))}
          </div>

          <div style={{ background: "rgba(245,140,24,0.05)", border: "1px solid rgba(245,140,24,0.15)", borderRadius: 12, padding: 24, marginBottom: 40 }}>
            <p style={{ fontSize: 14, fontWeight: 600, color: P, marginBottom: 4 }}>CEG Broker Advantage</p>
            <p style={{ fontSize: 13, color: G, lineHeight: 1.6 }}>
              As a CEG broker partner, our back-office team handles the entire Golden Visa application process for your clients, from DLD documentation to visa stamping. You close the deal, we handle the paperwork.
            </p>
          </div>

          {/* CTA */}
          <div style={{ background: P, borderRadius: 16, padding: 32, textAlign: "center" }}>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 8 }}>
              Access Golden Visa-Eligible Deals Now
            </h3>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", marginBottom: 20 }}>
              Browse 40+ properties above AED 2M in our live deal marketplace with full ROI data.
            </p>
            <Link href="/apply" className="inline-flex items-center gap-2" style={{ background: A, color: "#fff", padding: "12px 28px", borderRadius: 9999, fontSize: 14, fontWeight: 600, textDecoration: "none" }}>
              Apply as Broker <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: "Golden Visa Through Real Estate | The Complete Broker's Guide 2026",
        description: "How to help clients get UAE Golden Visa through property investment: AED 2M threshold, eligible properties, application process, and proven pitch strategies for brokers.",
        datePublished: "2026-03-24",
        author: { "@type": "Organization", name: "CEG Broker", url: "https://cegbroker.com" },
        publisher: { "@type": "Organization", name: "CEG Broker", url: "https://cegbroker.com" },
        mainEntityOfPage: { "@type": "WebPage", "@id": "https://cegbroker.com/blog/golden-visa-brokers-guide" },
      }) }} />
    </article>
  );
}
