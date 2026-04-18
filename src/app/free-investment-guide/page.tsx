import type { Metadata } from "next";
import Link from "next/link";
import { Download, Globe, ArrowRight, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Free Investment Guide | CEG Group",
  description:
    "Download our free Dubai investment guide in 6 languages. Everything you need to know about investing in Dubai real estate.",
};

export default function InvestmentGuidePage() {
  return (
    <>
      {/* Hero */}
      <section style={{ paddingTop: 128, paddingBottom: 56, background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
          <Download
            size={48}
            style={{ color: "#f58c18", margin: "0 auto 24px" }}
          />
          <h1 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#101b2e" }}>
            Free <span style={{ color: "#f58c18" }}>Investment Guide</span>
          </h1>
          <p style={{ fontSize: 18, color: "#656565", maxWidth: 640, margin: "16px auto 0" }}>
            Choose your preferred language to access the guide in the format
            that suits you best.
          </p>
        </div>
      </section>

      {/* Download Options */}
      <section style={{ padding: "56px 0", background: "#f8f8f8" }}>
        <div style={{ maxWidth: 768, margin: "0 auto", padding: "0 24px" }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { lang: "English", label: "Download", flag: "EN" },
              { lang: "Deutsch", label: "Herunterladen", flag: "DE" },
              { lang: "Chinese", label: "\u4e0b\u8f7d", flag: "CN" },
              { lang: "Spanish", label: "Descargar", flag: "ES" },
              { lang: "Russian", label: "\u0421\u043a\u0430\u0447\u0430\u0442\u044c", flag: "RU" },
              { lang: "Italian", label: "Scarica", flag: "IT" },
            ].map((item) => (
              <div
                key={item.lang}
                style={{ borderRadius: 16, border: "1px solid #f0f0f0", background: "#fff", padding: 24, textAlign: "center", cursor: "pointer" }}
              >
                <div style={{ width: 56, height: 56, background: "rgba(245,140,24,0.1)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                  <Globe
                    size={24}
                    style={{ color: "#f58c18" }}
                  />
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: "#101b2e", marginBottom: 4 }}>
                  {item.lang}
                </h3>
                <p style={{ color: "#f58c18", fontSize: 14, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                  <Download size={14} /> {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "56px 0", background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: "#101b2e", marginBottom: 16 }}>
            Need Personalized Advice?
          </h2>
          <p style={{ color: "#656565", marginBottom: 32 }}>
            Our investment experts are ready to help you navigate Dubai&apos;s real
            estate market.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#f58c18", color: "#fff", fontWeight: 600, fontSize: 14, padding: "12px 28px", borderRadius: 9999, textDecoration: "none" }}
            >
              <Phone size={16} /> Book Free Call
            </Link>
            <Link
              href="/buy-property"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", color: "#101b2e", fontWeight: 600, fontSize: 14, padding: "12px 28px", borderRadius: 9999, border: "1px solid #f0f0f0", textDecoration: "none" }}
            >
              View Properties <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
