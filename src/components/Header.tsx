"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";

const A = "#f58c18";
const P = "#101b2e";

const services = [
  { title: "Invest fractionally", badge: "CEGStake", link: "https://cegstake.com", desc: "Co-own premium Dubai property from AED 500" },
  { title: "Set up your company", badge: "CEG Setup", link: "https://cegsetup.com", desc: "UAE company formation, accounting & tax structuring" },
  { title: "Maximize rental income", badge: "CEG Booking", link: "https://cegbooking.com", desc: "We manage your property as a short-term rental" },
  { title: "Join our webinars", badge: "ceg.ag", link: "https://ceg.ag", desc: "Live expert sessions on investing & the Dubai market" },
];

const blogPosts = [
  { category: "Market Insight", color: "#16a34a", bg: "#f0fdf4", title: "Dubai yield report Q1 2026", desc: "Best areas ranked by rental yield %", slug: "/blog/dubai-yield-report-q1-2026" },
  { category: "Investment Strategy", color: "#d97706", bg: "#fffbeb", title: "Golden Visa: the broker's guide", desc: "Which deals qualify and how to pitch it", slug: "/blog/golden-visa-brokers-guide" },
  { category: "Market Insight", color: "#16a34a", bg: "#f0fdf4", title: "Best areas to watch in 2026", desc: "Where prices and demand are rising fast", slug: "/blog/best-areas-to-watch-2026" },
  { category: "Investment Strategy", color: "#d97706", bg: "#fffbeb", title: "Airbnb vs long-term: which earns more", desc: "Numbers by area and property type", slug: "/blog/airbnb-vs-long-term-rental" },
];

const aboutItems = [
  { title: "Our Story", desc: "How we built Dubai's top broker platform", href: "/about" },
  { title: "Contact Us", desc: "Speak to our partner team directly", href: "/contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const openMenu = (menu: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(menu);
  };

  const closeMenu = () => {
    timeoutRef.current = setTimeout(() => setActiveMenu(null), 150);
  };

  useEffect(() => {
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 50,
        backgroundColor: "rgba(16,27,46,0.92)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        padding: "12px 0",
        width: "100%",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center" }}>
          <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.025em", color: "#fff" }}>
            CEG <span style={{ color: A }}>Broker</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav style={{ display: "flex", alignItems: "center", gap: 4 }} className="hidden lg:flex">
          {/* Home */}
          <Link
            href="/"
            style={{
              padding: "8px 16px",
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 500,
              color: "rgba(255,255,255,0.85)",
              textDecoration: "none",
            }}
          >
            Home
          </Link>

          {/* Partner Hub: mega menu trigger */}
          <div
            style={{ position: "relative" }}
            onMouseEnter={() => openMenu("partner")}
            onMouseLeave={closeMenu}
          >
            <button
              style={{
                padding: "8px 16px",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 500,
                color: activeMenu === "partner" ? A : "rgba(255,255,255,0.85)",
                background: "none",
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 4,
                transition: "color 0.2s",
              }}
            >
              Partner Hub <ChevronDown size={14} style={{ opacity: 0.6, transform: activeMenu === "partner" ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }} />
            </button>

            {/* Mega menu */}
            {activeMenu === "partner" && (
              <div
                style={{
                  position: "absolute",
                  top: "100%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  marginTop: 12,
                  width: 780,
                  background: "#fff",
                  borderRadius: 16,
                  boxShadow: "0 20px 60px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05)",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  overflow: "hidden",
                }}
                onMouseEnter={() => openMenu("partner")}
                onMouseLeave={closeMenu}
              >
                {/* Left: CEG Services */}
                <div style={{ padding: 28, borderRight: "1px solid #f0f0f0" }}>
                  <p style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", color: "#999", marginBottom: 8 }}>
                    CEG Services
                  </p>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: P, marginBottom: 4 }}>
                    Your unfair advantage in Dubai
                  </h3>
                  <p style={{ fontSize: 13, color: "#888", lineHeight: 1.5, marginBottom: 20 }}>
                    Everything your clients need to buy, invest, and thrive in Dubai, handled by our network.
                  </p>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    {services.map((s, i) => (
                      <div key={s.title}>
                        {i > 0 && <div style={{ height: 1, background: "#f0f0f0", margin: "0" }} />}
                        <div style={{ padding: "14px 0" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                            <span style={{ fontSize: 14, fontWeight: 600, color: P }}>{s.title}</span>
                            <a
                              href={s.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 4,
                                fontSize: 11,
                                fontWeight: 600,
                                color: A,
                                background: "rgba(245,140,24,0.08)",
                                border: "1px solid rgba(245,140,24,0.2)",
                                borderRadius: 9999,
                                padding: "3px 10px",
                                textDecoration: "none",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {s.badge} <ArrowRight size={10} />
                            </a>
                          </div>
                          <p style={{ fontSize: 13, color: "#888", lineHeight: 1.4 }}>{s.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Insights */}
                <div style={{ padding: 28 }}>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 8 }}>
                    <p style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", color: "#999" }}>
                      Insights
                    </p>
                    <Link href="/blog" style={{ fontSize: 12, fontWeight: 600, color: A, textDecoration: "none", display: "flex", alignItems: "center", gap: 4 }}>
                      See all <ArrowRight size={12} />
                    </Link>
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: P, marginBottom: 4 }}>
                    Latest from CEG Broker
                  </h3>
                  <p style={{ fontSize: 13, color: "#888", lineHeight: 1.5, marginBottom: 20 }}>
                    Market data, area guides, and investment strategies, so you sell smarter.
                  </p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr" }}>
                    {blogPosts.map((post, i) => (
                      <Link
                        key={post.title}
                        href={post.slug}
                        onClick={() => setActiveMenu(null)}
                        style={{
                          display: "block",
                          padding: 14,
                          borderRight: i % 2 === 0 ? "1px solid #f0f0f0" : "none",
                          borderBottom: i < 2 ? "1px solid #f0f0f0" : "none",
                          cursor: "pointer",
                          textDecoration: "none",
                        }}
                      >
                        <span
                          style={{
                            display: "inline-block",
                            fontSize: 10,
                            fontWeight: 600,
                            color: post.color,
                            background: post.bg,
                            padding: "2px 8px",
                            borderRadius: 9999,
                            marginBottom: 8,
                          }}
                        >
                          {post.category}
                        </span>
                        <p style={{ fontSize: 13, fontWeight: 700, color: P, lineHeight: 1.3, marginBottom: 4 }}>
                          {post.title}
                        </p>
                        <p style={{ fontSize: 12, color: "#999", lineHeight: 1.4 }}>
                          {post.desc}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* About: small dropdown trigger */}
          <div
            style={{ position: "relative" }}
            onMouseEnter={() => openMenu("about")}
            onMouseLeave={closeMenu}
          >
            <button
              style={{
                padding: "8px 16px",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 500,
                color: activeMenu === "about" ? A : "rgba(255,255,255,0.85)",
                background: "none",
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 4,
                transition: "color 0.2s",
              }}
            >
              About <ChevronDown size={14} style={{ opacity: 0.6, transform: activeMenu === "about" ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }} />
            </button>

            {/* About dropdown */}
            {activeMenu === "about" && (
              <div
                style={{
                  position: "absolute",
                  top: "100%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  marginTop: 12,
                  width: 300,
                  background: "#fff",
                  borderRadius: 12,
                  boxShadow: "0 20px 60px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05)",
                  overflow: "hidden",
                }}
                onMouseEnter={() => openMenu("about")}
                onMouseLeave={closeMenu}
              >
                {aboutItems.map((item, i) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={() => setActiveMenu(null)}
                    style={{
                      display: "block",
                      padding: "16px 20px",
                      textDecoration: "none",
                      borderBottom: i < aboutItems.length - 1 ? "1px solid #f0f0f0" : "none",
                    }}
                  >
                    <p style={{ fontSize: 14, fontWeight: 600, color: P, marginBottom: 2 }}>{item.title}</p>
                    <p style={{ fontSize: 13, color: "#999", lineHeight: 1.4 }}>{item.desc}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Apply as Broker CTA */}
          <Link
            href="/apply"
            style={{
              marginLeft: 16,
              padding: "10px 24px",
              backgroundColor: A,
              color: "#fff",
              fontSize: 14,
              fontWeight: 600,
              borderRadius: 9999,
              textDecoration: "none",
              transition: "all 0.2s",
            }}
          >
            Apply as Broker
          </Link>
        </nav>

        {/* Mobile btn */}
        <button
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", padding: 8 }}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden" style={{ backgroundColor: P, borderTop: "1px solid rgba(255,255,255,0.1)", padding: 24, maxHeight: "80vh", overflowY: "auto" }}>
          <Link href="/" onClick={() => setMobileOpen(false)}
            style={{ display: "block", padding: "12px 0", fontSize: 14, fontWeight: 500, color: "rgba(255,255,255,0.85)", textDecoration: "none" }}>
            Home
          </Link>

          {/* Partner Hub: mobile */}
          <div style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <p style={{ padding: "12px 0 8px", fontSize: 14, fontWeight: 500, color: A }}>Partner Hub</p>
            <p style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "rgba(255,255,255,0.4)", marginBottom: 8 }}>CEG Services</p>
            {services.map((s) => (
              <a key={s.title} href={s.link} onClick={() => setMobileOpen(false)}
                style={{ display: "block", padding: "10px 0", textDecoration: "none" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>{s.title}</span>
                  <span style={{ fontSize: 10, fontWeight: 600, color: A, background: "rgba(245,140,24,0.15)", padding: "2px 8px", borderRadius: 9999 }}>{s.badge}</span>
                </div>
                <p style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>{s.desc}</p>
              </a>
            ))}
            <p style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "rgba(255,255,255,0.4)", marginTop: 16, marginBottom: 8 }}>Insights</p>
            {blogPosts.map((post) => (
              <div key={post.title} style={{ padding: "8px 0" }}>
                <span style={{ fontSize: 10, fontWeight: 600, color: post.color, background: "rgba(255,255,255,0.08)", padding: "2px 8px", borderRadius: 9999 }}>{post.category}</span>
                <p style={{ fontSize: 13, fontWeight: 600, color: "#fff", marginTop: 4 }}>{post.title}</p>
                <p style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>{post.desc}</p>
              </div>
            ))}
          </div>

          {/* About: mobile */}
          <div style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <p style={{ padding: "12px 0 8px", fontSize: 14, fontWeight: 500, color: A }}>About</p>
            {aboutItems.map((item) => (
              <Link key={item.title} href={item.href} onClick={() => setMobileOpen(false)}
                style={{ display: "block", padding: "8px 0", textDecoration: "none" }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>{item.title}</p>
                <p style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>{item.desc}</p>
              </Link>
            ))}
          </div>

          <Link href="/apply" onClick={() => setMobileOpen(false)}
            style={{ display: "block", textAlign: "center", marginTop: 16, padding: "10px 24px", backgroundColor: A, color: "#fff", fontSize: 14, fontWeight: 600, borderRadius: 9999, textDecoration: "none" }}>
            Apply as Broker
          </Link>
        </div>
      )}
    </header>
  );
}
