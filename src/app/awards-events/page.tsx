import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Users, Handshake, Calendar } from "lucide-react";

export const metadata: Metadata = {
  title: "Awards & Events | CEG Group",
  description:
    "CEG Group's awards, achievements, and industry events. Best Property Broker of the Year 2025.",
};

export default function AwardsEventsPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ paddingTop: 128, paddingBottom: 56, background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
          <Award size={48} style={{ color: "#f58c18", margin: "0 auto 24px" }} />
          <h1 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#101b2e" }}>
            Awards & <span style={{ color: "#f58c18" }}>Events</span>
          </h1>
          <p style={{ fontSize: 18, color: "#656565", maxWidth: 640, margin: "16px auto 0" }}>
            Recognized for excellence in real estate brokerage and business
            services in Dubai.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section style={{ padding: "56px 0", background: "#f8f8f8" }}>
        <div style={{ maxWidth: 896, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            {/* Sept 2025 */}
            <div style={{ borderRadius: 16, border: "1px solid #f0f0f0", background: "#fff", padding: 24 }}>
              <div className="flex items-start gap-4">
                <div style={{ width: 48, height: 48, background: "rgba(245,140,24,0.1)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Users size={24} style={{ color: "#f58c18" }} />
                </div>
                <div>
                  <div className="flex items-center gap-3" style={{ marginBottom: 8 }}>
                    <span style={{ color: "#f58c18", fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                      September 2025
                    </span>
                    <span style={{ background: "rgba(245,140,24,0.1)", color: "#f58c18", fontSize: 12, padding: "4px 8px", borderRadius: 6 }}>
                      Leadership
                    </span>
                  </div>
                  <h3 style={{ fontSize: 20, fontWeight: 700, color: "#101b2e", marginBottom: 12 }}>
                    CEG Group Welcomes Mahmood Al Sadi as Chairman
                  </h3>
                  <p style={{ color: "#656565", fontSize: 14, lineHeight: 1.7 }}>
                    Mahmood Al Sadi was appointed as Chairman & Head of
                    Structure (UAE) to lead strategic growth, corporate
                    governance, investor relations, and partnerships. This
                    appointment reinforces CEG Group&apos;s commitment to trust,
                    innovation, and global standards.
                  </p>
                </div>
              </div>
            </div>

            {/* May 2025 - Award */}
            <div style={{ borderRadius: 16, border: "1px solid rgba(245,140,24,0.2)", background: "#fff", padding: 24 }}>
              <div className="flex items-start gap-4">
                <div style={{ width: 48, height: 48, background: "rgba(245,140,24,0.1)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Award size={24} style={{ color: "#f58c18" }} />
                </div>
                <div>
                  <div className="flex items-center gap-3" style={{ marginBottom: 8 }}>
                    <span style={{ color: "#f58c18", fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                      May 2025
                    </span>
                    <span style={{ background: "rgba(245,140,24,0.1)", color: "#f58c18", fontSize: 12, padding: "4px 8px", borderRadius: 6 }}>
                      Award
                    </span>
                  </div>
                  <h3 style={{ fontSize: 20, fontWeight: 700, color: "#f58c18", marginBottom: 12 }}>
                    Best Property Broker of the Year - Dubai
                  </h3>
                  <p style={{ color: "#656565", fontSize: 14, lineHeight: 1.7 }}>
                    CEG Group received the prestigious &quot;Best Property Broker of
                    the Year in Dubai&quot; award at the 8th Golden Excellence
                    Awards 2025. This recognition highlights our dedication to
                    transparency, service excellence, and comprehensive support
                    for clients in business launches, real estate investment, and
                    relocation services.
                  </p>
                </div>
              </div>
            </div>

            {/* May 2025 - Influencer Awards */}
            <div style={{ borderRadius: 16, border: "1px solid #f0f0f0", background: "#fff", padding: 24 }}>
              <div className="flex items-start gap-4">
                <div style={{ width: 48, height: 48, background: "rgba(245,140,24,0.1)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Calendar size={24} style={{ color: "#f58c18" }} />
                </div>
                <div>
                  <div className="flex items-center gap-3" style={{ marginBottom: 8 }}>
                    <span style={{ color: "#f58c18", fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                      May 2025
                    </span>
                    <span style={{ background: "rgba(245,140,24,0.1)", color: "#f58c18", fontSize: 12, padding: "4px 8px", borderRadius: 6 }}>
                      Event
                    </span>
                  </div>
                  <h3 style={{ fontSize: 20, fontWeight: 700, color: "#101b2e", marginBottom: 12 }}>
                    International Influencer Leaders Awards
                  </h3>
                  <p style={{ color: "#656565", fontSize: 14, lineHeight: 1.7 }}>
                    CEG Group participated in this prestigious Dubai event
                    celebrating industry changemakers. The gathering featured
                    powerful conversations and recognition of journeys, hard
                    work, and fresh ideas across multiple sectors.
                  </p>
                </div>
              </div>
            </div>

            {/* April 2025 */}
            <div style={{ borderRadius: 16, border: "1px solid #f0f0f0", background: "#fff", padding: 24 }}>
              <div className="flex items-start gap-4">
                <div style={{ width: 48, height: 48, background: "rgba(245,140,24,0.1)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Handshake size={24} style={{ color: "#f58c18" }} />
                </div>
                <div>
                  <div className="flex items-center gap-3" style={{ marginBottom: 8 }}>
                    <span style={{ color: "#f58c18", fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                      April 2025
                    </span>
                    <span style={{ background: "rgba(245,140,24,0.1)", color: "#f58c18", fontSize: 12, padding: "4px 8px", borderRadius: 6 }}>
                      Partnership
                    </span>
                  </div>
                  <h3 style={{ fontSize: 20, fontWeight: 700, color: "#101b2e", marginBottom: 12 }}>
                    MOU Signed with IFZA & Guangxi Delegation
                  </h3>
                  <p style={{ color: "#656565", fontSize: 14, lineHeight: 1.7 }}>
                    CEG Group, alongside IFZA, signed a Memorandum of
                    Understanding with China&apos;s Guangxi Economic and Trade
                    Delegation to advance cross-border investment and trade
                    collaboration between China and the UAE.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "56px 0", background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#101b2e" }}>
            Partner With an Award-Winning Team
          </h2>
          <p style={{ fontSize: 18, color: "#656565", maxWidth: 640, margin: "16px auto 32px" }}>
            Join our growing network and benefit from our recognized expertise in
            Dubai real estate and business services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/partner-with-us"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#f58c18", color: "#fff", fontWeight: 600, fontSize: 14, padding: "12px 28px", borderRadius: 9999, textDecoration: "none" }}
            >
              Partner With Us <ArrowRight size={16} />
            </Link>
            <Link
              href="/contact"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", color: "#101b2e", fontWeight: 600, fontSize: 14, padding: "12px 28px", borderRadius: 9999, border: "1px solid #f0f0f0", textDecoration: "none" }}
            >
              Get in Touch <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
