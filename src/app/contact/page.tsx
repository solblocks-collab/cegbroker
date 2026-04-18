"use client";

import { Phone, Mail, Globe, MapPin, ExternalLink } from "lucide-react";

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ paddingTop: 128, paddingBottom: 56, background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
          <p style={{ fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#f58c18", marginBottom: 12 }}>
            Contact Us
          </p>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 700, color: "#101b2e", lineHeight: 1.15 }}>
            We Are Here <span style={{ color: "#f58c18" }}>For You</span>
          </h1>
          <p style={{ color: "#656565", fontSize: 18, maxWidth: 640, margin: "16px auto 0", lineHeight: 1.6 }}>
            Contact us for a personal consultation. We&apos;re ready to help you
            with real estate, business setup, and relocation in Dubai.
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section style={{ padding: "56px 0", background: "#f8f8f8" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div className="grid grid-cols-1 lg:grid-cols-2" style={{ gap: 48 }}>
            {/* Contact Details */}
            <div>
              <h2 style={{ fontSize: 24, fontWeight: 700, color: "#101b2e", marginBottom: 32 }}>Get in Touch</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                <a
                  href="tel:+971505942726"
                  className="flex items-start"
                  style={{ gap: 16, textDecoration: "none" }}
                >
                  <div className="flex items-center justify-center shrink-0" style={{ width: 48, height: 48, background: "rgba(245,140,24,0.1)", borderRadius: 8 }}>
                    <Phone size={20} style={{ color: "#f58c18" }} />
                  </div>
                  <div>
                    <p style={{ color: "#656565", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>
                      Phone
                    </p>
                    <p style={{ color: "#101b2e", fontWeight: 600 }}>
                      +971 50 594 2726
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:broker@ceg.ag"
                  className="flex items-start"
                  style={{ gap: 16, textDecoration: "none" }}
                >
                  <div className="flex items-center justify-center shrink-0" style={{ width: 48, height: 48, background: "rgba(245,140,24,0.1)", borderRadius: 8 }}>
                    <Mail size={20} style={{ color: "#f58c18" }} />
                  </div>
                  <div>
                    <p style={{ color: "#656565", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>
                      Email
                    </p>
                    <p style={{ color: "#101b2e", fontWeight: 600 }}>
                      broker@ceg.ag
                    </p>
                  </div>
                </a>

                <a
                  href="https://cegbroker.com"
                  className="flex items-start"
                  style={{ gap: 16, textDecoration: "none" }}
                >
                  <div className="flex items-center justify-center shrink-0" style={{ width: 48, height: 48, background: "rgba(245,140,24,0.1)", borderRadius: 8 }}>
                    <Globe size={20} style={{ color: "#f58c18" }} />
                  </div>
                  <div>
                    <p style={{ color: "#656565", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>
                      Website
                    </p>
                    <p style={{ color: "#101b2e", fontWeight: 600 }}>
                      cegbroker.com
                    </p>
                  </div>
                </a>

                <div className="flex items-start" style={{ gap: 16 }}>
                  <div className="flex items-center justify-center shrink-0" style={{ width: 48, height: 48, background: "rgba(245,140,24,0.1)", borderRadius: 8 }}>
                    <MapPin size={20} style={{ color: "#f58c18" }} />
                  </div>
                  <div>
                    <p style={{ color: "#656565", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>
                      Location
                    </p>
                    <p style={{ color: "#101b2e", fontWeight: 600 }}>Dubai, UAE</p>
                  </div>
                </div>
              </div>

              {/* Social */}
              <div style={{ marginTop: 40 }}>
                <p style={{ color: "#656565", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16 }}>
                  Follow Us
                </p>
                <div className="flex" style={{ gap: 12 }}>
                  <a
                    href="https://www.facebook.com/chriselliottgroup.en/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center"
                    style={{ width: 40, height: 40, background: "#f0f0f0", color: "#656565", borderRadius: 8, textDecoration: "none" }}
                    aria-label="Facebook"
                  >
                    <span style={{ fontSize: 14, fontWeight: 700 }}>f</span>
                  </a>
                  <a
                    href="https://x.com/Emiratesbsetup"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center"
                    style={{ width: 40, height: 40, background: "#f0f0f0", color: "#656565", borderRadius: 8, textDecoration: "none" }}
                    aria-label="X / Twitter"
                  >
                    <span style={{ fontSize: 14, fontWeight: 700 }}>X</span>
                  </a>
                  <a
                    href="https://www.youtube.com/@chriselliottgroup"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center"
                    style={{ width: 40, height: 40, background: "#f0f0f0", color: "#656565", borderRadius: 8, textDecoration: "none" }}
                    aria-label="YouTube"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div style={{ background: "#fff", border: "1px solid #f0f0f0", borderRadius: 16, padding: 32 }}>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: "#101b2e", marginBottom: 24 }}>
                Free Consultation
              </h3>
              <form
                style={{ display: "flex", flexDirection: "column", gap: 20 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const name = formData.get("name");
                  const email = formData.get("email");
                  const phone = formData.get("phone");
                  const message = formData.get("message");
                  window.open(
                    `mailto:broker@ceg.ag?subject=Consultation Request from ${name}&body=Name: ${name}%0AEmail: ${email}%0APhone: ${phone}%0A%0A${message}`,
                    "_blank"
                  );
                }}
              >
                <div>
                  <label
                    htmlFor="name"
                    style={{ display: "block", color: "#656565", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full"
                    style={{ background: "#fff", border: "1px solid #f0f0f0", padding: "12px 16px", color: "#101b2e", fontSize: 14, borderRadius: 8, outline: "none", boxSizing: "border-box", width: "100%" }}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    style={{ display: "block", color: "#656565", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full"
                    style={{ background: "#fff", border: "1px solid #f0f0f0", padding: "12px 16px", color: "#101b2e", fontSize: 14, borderRadius: 8, outline: "none", boxSizing: "border-box", width: "100%" }}
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    style={{ display: "block", color: "#656565", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full"
                    style={{ background: "#fff", border: "1px solid #f0f0f0", padding: "12px 16px", color: "#101b2e", fontSize: 14, borderRadius: 8, outline: "none", boxSizing: "border-box", width: "100%" }}
                    placeholder="+971 XX XXX XXXX"
                  />
                </div>
                <div>
                  <label
                    htmlFor="interest"
                    style={{ display: "block", color: "#656565", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}
                  >
                    I&apos;m Interested In
                  </label>
                  <select
                    id="interest"
                    name="interest"
                    className="w-full"
                    style={{ background: "#fff", border: "1px solid #f0f0f0", padding: "12px 16px", color: "#101b2e", fontSize: 14, borderRadius: 8, outline: "none", boxSizing: "border-box", width: "100%" }}
                  >
                    <option value="real-estate">Real Estate Investment</option>
                    <option value="business-setup">Business Setup</option>
                    <option value="relocation">Relocation Services</option>
                    <option value="partnership">Partnership</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    style={{ display: "block", color: "#656565", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full"
                    style={{ background: "#fff", border: "1px solid #f0f0f0", padding: "12px 16px", color: "#101b2e", fontSize: 14, borderRadius: 8, outline: "none", resize: "none", boxSizing: "border-box", width: "100%" }}
                    placeholder="Tell us about your requirements..."
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center"
                  style={{ width: "100%", gap: 8, background: "#f58c18", color: "#fff", fontSize: 16, fontWeight: 600, padding: "14px 32px", borderRadius: 9999, border: "none", cursor: "pointer" }}
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section style={{ padding: "56px 0", background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: "#101b2e", marginBottom: 16 }}>Prefer WhatsApp?</h2>
          <p style={{ color: "#656565", marginBottom: 24 }}>
            Reach us instantly on WhatsApp for quick responses.
          </p>
          <a
            href="https://wa.me/971505942726"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center"
            style={{ gap: 8, background: "#f58c18", color: "#fff", fontSize: 16, fontWeight: 600, padding: "14px 32px", borderRadius: 9999, textDecoration: "none" }}
          >
            <Phone size={18} /> Chat on WhatsApp
          </a>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "CEG Broker",
        description: "Dubai real estate broker partner platform | access premium Dubai investment properties and earn 50% commission.",
        url: "https://cegbroker.com",
        telephone: "+971505942726",
        email: "broker@ceg.ag",
        address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
        geo: { "@type": "GeoCoordinates", latitude: "25.2048", longitude: "55.2708" },
        areaServed: { "@type": "City", name: "Dubai" },
        contactPoint: { "@type": "ContactPoint", telephone: "+971505942726", email: "broker@ceg.ag", contactType: "sales", availableLanguage: ["English", "Arabic"] },
      }) }} />
    </>
  );
}
