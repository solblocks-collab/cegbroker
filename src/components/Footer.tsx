import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#101b2e", color: "#fff", width: "100%" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "64px 24px" }}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4" style={{ gap: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ marginBottom: 24 }}>
              <span style={{ fontSize: 22, fontWeight: 700, color: "#fff" }}>
                CEG <span style={{ color: "#f58c18" }}>Broker</span>
              </span>
            </div>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 1.7, marginBottom: 24 }}>
              Your Trusted Partner for Dubai Real Estate Brokerage &amp; Investment
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              {[
                { label: "YT", href: "https://www.youtube.com/@chriselliottgroup" },
                { label: "f", href: "https://www.facebook.com/chriselliottgroup.en/" },
                { label: "IG", href: "https://www.instagram.com/ceggroup._/" },
                { label: "in", href: "https://www.linkedin.com/company/ceg-group-ag/" },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  style={{ width: 40, height: 40, borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.6)", textDecoration: "none" }}>
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 24, color: "#f58c18" }}>Quick Links</h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { label: "About", href: "/about" },
                { label: "How It Works", href: "/#how-it-works" },
                { label: "Deal Marketplace", href: "/#marketplace" },
                { label: "Market Intelligence", href: "/#intelligence" },
                { label: "Awards & Events", href: "/awards-events" },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", textDecoration: "none" }}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Businesses */}
          <div>
            <h3 style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 24, color: "#f58c18" }}>Our Businesses</h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { name: "CEG Broker", desc: "International Real Estate", href: "https://cegbroker.com" },
                { name: "CEG Setup", desc: "Company Formation", href: "https://cegsetup.com" },
                { name: "CEG Stake", desc: "Fractional Ownership", href: "https://cegstake.com" },
                { name: "CEG Booking", desc: "Short-Term Rentals", href: "https://cegbooking.com" },
                { name: "CEG Accounting", desc: "International Bookkeeping", href: "https://cegaccounting.com" },
              ].map((b) => (
                <li key={b.name}>
                  <a href={b.href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                    <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)" }}>{b.name}</span>
                    <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", marginLeft: 8 }}>{b.desc}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 24, color: "#f58c18" }}>Contact</h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 16 }}>
              <li style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                <MapPin size={18} style={{ color: "#f58c18", flexShrink: 0, marginTop: 2 }} />
                <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)" }}>Dubai, United Arab Emirates</span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Mail size={18} style={{ color: "#f58c18", flexShrink: 0 }} />
                <a href="mailto:broker@ceg.ag" style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", textDecoration: "none" }}>broker@ceg.ag</a>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Phone size={18} style={{ color: "#f58c18", flexShrink: 0 }} />
                <a href="tel:+971505942726" style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", textDecoration: "none" }}>+971 50 594 2726</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ marginTop: 64, paddingTop: 32, borderTop: "1px solid rgba(255,255,255,0.1)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)" }}>&copy; {new Date().getFullYear()} CEG Group. All rights reserved.</p>
          <div style={{ display: "flex", gap: 24 }}>
            <Link href="#" style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", textDecoration: "none" }}>Privacy Policy</Link>
            <Link href="#" style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", textDecoration: "none" }}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
