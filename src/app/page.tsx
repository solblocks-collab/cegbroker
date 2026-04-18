import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  Award,
  Bell,
  Building2,
  DollarSign,
  FileText,
  Globe,
  LineChart,
  Shield,
  Star,
  TrendingUp,
  Trophy,
} from "lucide-react";
import CommissionCalculator from "@/components/CommissionCalculator";

export const metadata: Metadata = {
  title: "Earn Commission as a Dubai Real Estate Broker | CEG Broker",
  description: "Access 127+ premium Dubai investment properties, earn 50% commission on every deal, close clients globally. Free to join. No inventory needed.",
};

const P = "#101b2e";
const A = "#f58c18";
const G = "#656565";
const LG = "#f8f8f8";
const BD = "#f0f0f0";

export default function Home() {
  return (
    <>
      {/* ===== SECTION 1: HERO ===== */}
      <section style={{ paddingTop: 128, paddingBottom: 80, background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div className="grid grid-cols-1 lg:grid-cols-2" style={{ gap: 64, alignItems: "center" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 9999, background: "rgba(245,140,24,0.08)", border: "1px solid rgba(245,140,24,0.25)", color: A, fontSize: 14, marginBottom: 32 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: A }} className="animate-pulse-dot" />
                <span style={{ fontWeight: 600 }}>Dubai Real Estate Broker Platform</span>
              </div>
              <h1 style={{ fontSize: "clamp(30px, 5vw, 52px)", fontWeight: 700, color: P, lineHeight: 1.15, marginBottom: 24 }}>
                The world&apos;s brokers are selling Dubai.{" "}
                <span style={{ color: A }}>Are you?</span>
              </h1>
              <p style={{ fontSize: 16, color: G, lineHeight: 1.7, marginBottom: 40, maxWidth: 560 }}>
                Access 127+ premium Dubai investment properties, close clients globally, no inventory, no paperwork, no on-ground presence needed.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
                <Link href="/apply" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "16px 32px", background: A, color: "#fff", fontWeight: 600, fontSize: 15, borderRadius: 9999, textDecoration: "none" }}>
                  Apply as Broker <ArrowRight size={18} />
                </Link>
                <Link href="#how-it-works" style={{ padding: "16px 32px", background: P, color: "#fff", fontWeight: 600, fontSize: 15, borderRadius: 9999, textDecoration: "none" }}>
                  See How It Works
                </Link>
              </div>
            </div>
            <div style={{ position: "relative" }}>
              <div style={{ borderRadius: 16, overflow: "hidden", aspectRatio: "4/3", position: "relative", boxShadow: "0 20px 60px rgba(0,0,0,0.15)" }}>
                <Image src="/home/hero-image.jpg" alt="Dubai investment properties skyline | CEG Broker" fill className="object-cover" priority />
              </div>
              <div style={{ position: "absolute", bottom: -20, left: -20, background: A, color: "#fff", borderRadius: 12, padding: 20, boxShadow: "0 8px 24px rgba(245,140,24,0.3)" }}>
                <div style={{ fontSize: 28, fontWeight: 700 }}>400+</div>
                <div style={{ fontSize: 14, fontWeight: 500 }}>Developer Partners</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 2: HOW IT WORKS ===== */}
      <section id="how-it-works" style={{ padding: "64px 0", background: LG }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ fontSize: 15, fontWeight: 600, color: A, marginBottom: 12 }}>Simple Process</p>
            <h2 style={{ fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 700, color: P, lineHeight: 1.2, maxWidth: 720, margin: "0 auto" }}>
              How to become a Dubai real estate broker partner: in 3 steps
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 24 }}>
            {[
              {
                step: "01",
                title: "Register free: go live in 48 hours",
                desc: "Apply in minutes. Get verified, assigned a dedicated partner manager, and unlock full dashboard access, all within 48 hours. No upfront cost, ever.",
                image: "/home/step-register.jpg",
                alt: "Register as Dubai real estate broker | CEG Broker",
              },
              {
                step: "02",
                title: "Pick Dubai investment properties your clients will love",
                desc: "Browse 127+ premium Dubai investment properties updated daily. Filter by ROI, rental yield, budget, and area, so you walk into every conversation prepared.",
                image: "/home/step-deals.jpg",
                alt: "Browse Dubai investment properties marketplace | CEG Broker",
              },
              {
                step: "03",
                title: "Close from anywhere. Earn 50% of every deal.",
                desc: "Our on-ground Dubai team handles viewings, paperwork, and closing. You track every deal and commission in real time from your dashboard.",
                image: "/home/step-earn.jpg",
                alt: "Earn commission on Dubai real estate deals | CEG Broker",
              },
            ].map((item) => (
              <div key={item.step} style={{ background: "#fff", borderRadius: 16, overflow: "hidden", border: `1px solid ${BD}`, display: "flex", flexDirection: "column" }}>
                <div style={{ position: "relative", height: 200, overflow: "hidden" }}>
                  <Image src={item.image} alt={item.alt} fill className="object-cover" />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(16,27,46,0.6), transparent)" }} />
                  <div style={{ position: "absolute", bottom: 16, left: 20, display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 8, background: A, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14 }}>{item.step}</div>
                    <span style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>Step {item.step}</span>
                  </div>
                </div>
                <div style={{ padding: 24, flex: 1 }}>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: P, marginBottom: 10, lineHeight: 1.3 }}>{item.title}</h3>
                  <p style={{ fontSize: 15, color: G, lineHeight: 1.7 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 3: WHY CHOOSE US (compact strip) ===== */}
      <section style={{ padding: "64px 0", background: "#fff", borderTop: `1px solid ${BD}`, borderBottom: `1px solid ${BD}` }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 700, color: P, textAlign: "center", marginBottom: 32 }}>
            Why international brokers choose CEG Broker for Dubai
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4" style={{ gap: 0 }}>
            {[
              { icon: DollarSign, title: "Free to join. Free forever.", desc: "No fees, no charges. You only earn." },
              { icon: Building2, title: "127+ properties ready today", desc: "From 400+ developers, updated daily." },
              { icon: Globe, title: "Sell from anywhere", desc: "We handle Dubai on the ground." },
              { icon: Shield, title: "We handle everything", desc: "Contracts, legal, after-sales, done." },
            ].map((item, i) => (
              <div key={item.title} style={{ padding: "0 20px", borderLeft: i > 0 ? `1px solid ${BD}` : "none", textAlign: "center" }}>
                <div style={{ width: 44, height: 44, borderRadius: 10, background: "rgba(245,140,24,0.08)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
                  <item.icon size={20} style={{ color: A }} />
                </div>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: P, marginBottom: 4, lineHeight: 1.3 }}>{item.title}</h3>
                <p style={{ fontSize: 13, color: G, lineHeight: 1.5 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 4: LIVE MARKETPLACE (compact) ===== */}
      <section id="marketplace" style={{ padding: "64px 0", background: LG }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr]" style={{ gap: 32, alignItems: "start" }}>
            {/* Left: Text */}
            <div style={{ position: "sticky", top: 100 }}>
              <div className="flex items-center gap-3" style={{ marginBottom: 12 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e" }} className="animate-pulse-dot" />
                <p style={{ fontSize: 15, fontWeight: 600, color: A }}>Live Marketplace</p>
              </div>
              <h2 style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 700, color: P, lineHeight: 1.2, marginBottom: 10 }}>
                Featured Dubai investment properties
              </h2>
              <p style={{ fontSize: 15, color: G, lineHeight: 1.6, marginBottom: 24 }}>
                127+ premium listings updated daily. Here are two top picks from our marketplace.
              </p>
              <Link href="/apply" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "12px 24px", background: A, color: "#fff", fontWeight: 600, fontSize: 14, borderRadius: 9999, textDecoration: "none" }}>
                Access All Properties <ArrowRight size={16} />
              </Link>
            </div>

            {/* Right: Two Property Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: 16 }}>
              {[
                { name: "DWTN Residences", developer: "Emaar Properties", area: "Business Bay", type: "Off-Plan", category: "2 BR Apartment", price: "AED 1,860,000", roi: "10.2%", yield: "6.0%", plan: "60/40", size: "1,250 sqft", image: "/properties/prop-001.svg", hot: true },
                { name: "Creek Vista", developer: "Emaar Properties", area: "Creek Harbour", type: "Off-Plan", category: "1 BR Apartment", price: "AED 1,320,000", roi: "8.5%", yield: "5.8%", plan: "50/50", size: "850 sqft", image: "/properties/prop-003.svg", hot: true },
              ].map((property) => (
                <div key={property.name} style={{ background: "#fff", borderRadius: 14, overflow: "hidden", border: `1px solid ${BD}`, boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
                  {/* Property Image */}
                  <div style={{ position: "relative", height: 180, overflow: "hidden", background: P }}>
                    <Image src={property.image} alt={`${property.name} | ${property.area}`} fill className="object-cover" />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(16,27,46,0.5), transparent 60%)" }} />
                    <div className="flex items-center gap-2" style={{ position: "absolute", top: 10, left: 10 }}>
                      <span style={{ fontSize: 10, fontWeight: 600, padding: "3px 10px", borderRadius: 9999, background: "rgba(16,27,46,0.75)", color: "#fff", backdropFilter: "blur(8px)" }}>{property.type}</span>
                      {property.hot && (
                        <span style={{ fontSize: 10, fontWeight: 600, padding: "3px 10px", borderRadius: 9999, background: "rgba(234,88,12,0.9)", color: "#fff" }}>Hot Deal</span>
                      )}
                    </div>
                    <div style={{ position: "absolute", bottom: 10, left: 12 }}>
                      <p style={{ fontSize: 18, fontWeight: 700, color: "#fff" }}>{property.price}</p>
                      <p style={{ fontSize: 11, color: "rgba(255,255,255,0.75)", fontWeight: 500 }}>{property.category} · {property.size}</p>
                    </div>
                  </div>
                  {/* Property Info */}
                  <div style={{ padding: 16 }}>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: P, marginBottom: 2 }}>{property.name}</h3>
                    <p style={{ fontSize: 12, color: G, marginBottom: 12 }}>{property.developer} · {property.area}</p>
                    <div className="flex items-center gap-3" style={{ marginBottom: 14 }}>
                      <div style={{ flex: 1, background: "rgba(22,163,74,0.06)", borderRadius: 8, padding: "8px 6px", textAlign: "center" }}>
                        <p style={{ fontSize: 10, color: G, marginBottom: 2 }}>ROI</p>
                        <p style={{ fontSize: 15, fontWeight: 700, color: "#16a34a" }}>{property.roi}</p>
                      </div>
                      <div style={{ flex: 1, background: "rgba(16,27,46,0.04)", borderRadius: 8, padding: "8px 6px", textAlign: "center" }}>
                        <p style={{ fontSize: 10, color: G, marginBottom: 2 }}>Yield</p>
                        <p style={{ fontSize: 15, fontWeight: 700, color: P }}>{property.yield}</p>
                      </div>
                      <div style={{ flex: 1, background: "rgba(245,140,24,0.06)", borderRadius: 8, padding: "8px 6px", textAlign: "center" }}>
                        <p style={{ fontSize: 10, color: G, marginBottom: 2 }}>Plan</p>
                        <p style={{ fontSize: 15, fontWeight: 700, color: A }}>{property.plan}</p>
                      </div>
                    </div>
                    <Link href="/apply" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "10px 16px", background: P, color: "#fff", fontWeight: 600, fontSize: 13, borderRadius: 8, textDecoration: "none", width: "100%" }}>
                      View Details <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 5: MARKET INTELLIGENCE ===== */}
      <section id="intelligence" style={{ padding: "64px 0", background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div className="grid grid-cols-1 lg:grid-cols-2" style={{ gap: 32, alignItems: "stretch", overflow: "hidden" }}>
            {/* Left: Features */}
            <div style={{ display: "flex", flexDirection: "column" }}>
              <p style={{ fontSize: 15, fontWeight: 600, color: A, marginBottom: 10 }}>Market Intelligence</p>
              <h2 style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 700, color: P, lineHeight: 1.2, marginBottom: 8 }}>
                Your edge before every Dubai property conversation.
              </h2>
              <p style={{ fontSize: 15, color: G, lineHeight: 1.6, marginBottom: 20 }}>
                Every registered broker gets live market intelligence and a full sales toolkit, free.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
                {[
                  { icon: Building2, title: "Live Deal Marketplace", desc: "127+ Dubai properties with ROI, yield & payment data" },
                  { icon: TrendingUp, title: "Hot Area Rankings", desc: "Weekly Dubai area performance by rental yield" },
                  { icon: LineChart, title: "Investment Strategies", desc: "Flip, rental, Airbnb & Golden Visa plays" },
                  { icon: FileText, title: "Sales Toolkit", desc: "Pitch decks, WhatsApp scripts & email templates" },
                  { icon: DollarSign, title: "Commission Tracker", desc: "Live pipeline & earnings overview" },
                  { icon: Bell, title: "Deal Alerts", desc: "Below-market Dubai deals & last available units" },
                ].map((f) => (
                  <div key={f.title} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: "rgba(245,140,24,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <f.icon size={16} style={{ color: A }} />
                    </div>
                    <div>
                      <p style={{ fontSize: 14, fontWeight: 600, color: P, marginBottom: 1 }}>{f.title}</p>
                      <p style={{ fontSize: 13, color: G, lineHeight: 1.4 }}>{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 20 }}>
                <Link href="/apply" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "12px 24px", background: A, color: "#fff", fontWeight: 600, fontSize: 14, borderRadius: 9999, textDecoration: "none" }}>
                  Get Dashboard Access <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* Right: Real Dashboard Preview */}
            <div style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 20px 60px rgba(16,27,46,0.18)", border: "1px solid rgba(16,27,46,0.08)", minWidth: 0 }}>
              {/* Browser-style top bar */}
              <div style={{ background: "#1e293b", padding: "10px 16px", display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ display: "flex", gap: 6 }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444" }} />
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#eab308" }} />
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#22c55e" }} />
                </div>
                <div style={{ flex: 1, background: "rgba(255,255,255,0.08)", borderRadius: 6, padding: "4px 12px", fontSize: 11, color: "rgba(255,255,255,0.5)", marginLeft: 8 }}>
                  app.cegbroker.com/dashboard
                </div>
                <div className="flex items-center gap-4" style={{ marginLeft: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e" }} className="animate-pulse-dot" />
                  <span style={{ fontSize: 10, fontWeight: 600, color: "#22c55e" }}>Live</span>
                </div>
              </div>
              {/* Dashboard content */}
              <div style={{ background: "#f8f8f8", padding: 20 }}>
                {/* Sidebar + Main layout */}
                <div style={{ display: "flex", gap: 12 }}>
                  {/* Mini sidebar */}
                  <div className="hidden md:flex" style={{ width: 44, flexDirection: "column", gap: 10, flexShrink: 0, paddingTop: 4 }}>
                    {[Building2, TrendingUp, LineChart, FileText, DollarSign, Bell].map((Icon, i) => (
                      <div key={i} style={{ width: 36, height: 36, borderRadius: 8, background: i === 0 ? "rgba(245,140,24,0.15)" : "#fff", display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${i === 0 ? "rgba(245,140,24,0.25)" : BD}` }}>
                        <Icon size={16} style={{ color: i === 0 ? A : G }} />
                      </div>
                    ))}
                  </div>
                  {/* Main dashboard area */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="grid grid-cols-4 gap-2" style={{ marginBottom: 14 }}>
                      {[
                        { label: "Avg Yield", value: "7.9%", color: "#22c55e" },
                        { label: "Listings", value: "127", color: P },
                        { label: "Pipeline", value: "4.2M", color: P },
                        { label: "Earned", value: "84K", color: A },
                      ].map((s) => (
                        <div key={s.label} style={{ background: "#fff", borderRadius: 8, padding: "8px 6px", textAlign: "center", border: `1px solid ${BD}` }}>
                          <p style={{ fontSize: 9, color: G, marginBottom: 2 }}>{s.label}</p>
                          <p style={{ fontSize: 14, fontWeight: 700, color: s.color }}>{s.value}</p>
                        </div>
                      ))}
                    </div>
                    {/* Hot Areas */}
                    <p style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: G, marginBottom: 8 }}>Hot Area Rankings</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}>
                      {[
                        { area: "JVC", yield: "9.1%", pct: 91 },
                        { area: "Business Bay", yield: "8.2%", pct: 82 },
                        { area: "Creek Harbour", yield: "7.9%", pct: 79 },
                      ].map((a) => (
                        <div key={a.area}>
                          <div className="flex justify-between" style={{ marginBottom: 3 }}>
                            <span style={{ fontSize: 11, fontWeight: 500, color: P }}>{a.area}</span>
                            <span style={{ fontSize: 11, fontWeight: 700, color: "#22c55e" }}>{a.yield}</span>
                          </div>
                          <div style={{ height: 5, borderRadius: 3, background: "#e5e7eb" }}>
                            <div style={{ height: "100%", width: `${a.pct}%`, borderRadius: 3, background: `linear-gradient(90deg, ${A}, #22c55e)` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                    {/* Live Deals */}
                    <p style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: G, marginBottom: 8 }}>Live Deals</p>
                    <div className="grid grid-cols-2 gap-2" style={{ marginBottom: 12 }}>
                      {[
                        { name: "DWTN Residences", area: "Business Bay", roi: "10.2%" },
                        { name: "Creek Vista", area: "Creek Harbour", roi: "8.5%" },
                        { name: "Marina Heights", area: "Dubai Marina", roi: "9.2%" },
                        { name: "JVC Garden Homes", area: "JVC", roi: "11.5%" },
                      ].map((d) => (
                        <div key={d.name} style={{ background: "#fff", borderRadius: 8, padding: "8px 10px", border: `1px solid ${BD}` }}>
                          <p style={{ fontSize: 11, fontWeight: 600, color: P, marginBottom: 1 }}>{d.name}</p>
                          <p style={{ fontSize: 9, color: G, marginBottom: 4 }}>{d.area}</p>
                          <span style={{ fontSize: 12, fontWeight: 700, color: "#22c55e" }}>{d.roi} ROI</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {["Pitch decks", "WhatsApp scripts", "Email templates"].map((t) => (
                        <span key={t} style={{ fontSize: 10, fontWeight: 500, color: G, background: "#fff", border: `1px solid ${BD}`, padding: "4px 10px", borderRadius: 9999 }}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 6+7: NO.1 BROKER AWARDS & COMMISSION CALCULATOR (compact) ===== */}
      <section style={{ padding: "64px 0", background: LG }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div className="grid grid-cols-1 lg:grid-cols-2" style={{ gap: 16, alignItems: "stretch" }}>
            {/* Left: No.1 Broker Awards */}
            <div style={{ background: "linear-gradient(135deg, #1c1408 0%, #2a1d0d 50%, #3d2a12 100%)", borderRadius: 14, overflow: "hidden", display: "flex", flexDirection: "column", height: "100%" }}>
              {/* Award Ceremony Image */}
              <div style={{ position: "relative", height: 220, overflow: "hidden", flexShrink: 0 }}>
                <Image src="/awards/award-golden-excellence.webp" alt="CEG team at the 8th Golden Excellence Awards Dubai 2025" fill className="object-cover" style={{ objectPosition: "center 30%" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, #1c1408 5%, rgba(28,20,8,0.3) 50%, transparent 100%)" }} />
                <div style={{ position: "absolute", top: 12, left: 14 }}>
                  <div className="flex items-center gap-2" style={{ background: "rgba(16,27,46,0.6)", backdropFilter: "blur(8px)", borderRadius: 8, padding: "5px 10px" }}>
                    <Trophy size={14} style={{ color: A }} />
                    <span style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: A }}>No.1 Broker Awards</span>
                  </div>
                </div>
                <div style={{ position: "absolute", bottom: 12, left: 14, right: 14 }}>
                  <h2 style={{ fontSize: 20, fontWeight: 700, color: "#fff", lineHeight: 1.2, marginBottom: 2 }}>
                    Best Property Broker of the Year
                  </h2>
                  <p style={{ fontSize: 12, color: A, fontWeight: 600 }}>8th Golden Excellence Awards, Dubai 2025</p>
                </div>
              </div>
              {/* Award Details: fills remaining space */}
              <div style={{ padding: "14px 14px 16px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 12 }}>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.6 }}>
                  CEG Group receives the prestigious &apos;Best Property Broker of the Year&apos; award at the 8th Golden Excellence Awards, recognizing our commitment to exceptional client service and market performance.
                </p>

                {/* Award Criteria */}
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[
                    { icon: Star, text: "Exceptional client service & satisfaction" },
                    { icon: TrendingUp, text: "Outstanding market performance in Dubai real estate" },
                    { icon: Shield, text: "Consistency, transparency & superior outcomes" },
                  ].map((item) => (
                    <div key={item.text} className="flex items-center gap-10" style={{ background: "rgba(255,255,255,0.04)", borderRadius: 8, padding: "8px 12px", border: "1px solid rgba(255,255,255,0.06)" }}>
                      <item.icon size={14} style={{ color: A, flexShrink: 0 }} />
                      <span style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", lineHeight: 1.4 }}>{item.text}</span>
                    </div>
                  ))}
                </div>

                {/* Award Source */}
                <div className="flex items-center gap-3" style={{ background: "rgba(245,140,24,0.08)", borderRadius: 8, padding: "10px 12px", border: "1px solid rgba(245,140,24,0.15)" }}>
                  <Trophy size={16} style={{ color: A, flexShrink: 0 }} />
                  <span style={{ fontSize: 11, fontWeight: 600, color: A, lineHeight: 1.3 }}>Recognized among 500+ brokerages across the UAE at the 2025 Golden Excellence Awards ceremony in Dubai</span>
                </div>
              </div>
            </div>

            {/* Right: Commission Calculator (compact) */}
            <div style={{ background: "#fff", borderRadius: 14, padding: 24, border: `1px solid ${BD}` }}>
              <p style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: A, marginBottom: 4 }}>Commission Calculator</p>
              <h2 style={{ fontSize: 18, fontWeight: 700, color: P, lineHeight: 1.25, marginBottom: 14 }}>
                How much could you earn per deal?
              </h2>
              <CommissionCalculator />
            </div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 8: FINAL CTA ===== */}
      <section style={{ padding: "64px 0", background: "#fff" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 700, color: P, lineHeight: 1.2, marginBottom: 16 }}>
            Ready to add Dubai investment properties to your portfolio?
          </h2>
          <p style={{ fontSize: 16, color: G, marginBottom: 32, lineHeight: 1.7 }}>
            Join free, get Dubai real estate broker dashboard access in 48 hours, and earn 50% on every deal. We handle everything in Dubai so you don&apos;t have to.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 16 }}>
            <Link href="/apply" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "16px 32px", background: A, color: "#fff", fontWeight: 600, fontSize: 15, borderRadius: 9999, textDecoration: "none" }}>
              Apply as Broker <ArrowRight size={18} />
            </Link>
            <Link href="/contact" style={{ padding: "16px 32px", background: P, color: "#fff", fontWeight: 600, fontSize: 15, borderRadius: 9999, textDecoration: "none" }}>
              Talk to our team
            </Link>
          </div>
        </div>
      </section>

      {/* ===== SCHEMA MARKUP ===== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                name: "CEG Broker",
                url: "https://cegbroker.com",
                description: "Dubai real estate broker partner platform | access 127+ premium Dubai investment properties and earn 50% commission.",
                contactPoint: { "@type": "ContactPoint", email: "broker@ceg.ag", contactType: "sales" },
              },
              {
                "@type": "FinancialCalculator",
                name: "Dubai Property Commission Calculator",
                description: "Calculate your 50% commission split on Dubai investment properties.",
                url: "https://cegbroker.com/#commission-calculator",
              },
            ],
          }),
        }}
      />
    </>
  );
}
