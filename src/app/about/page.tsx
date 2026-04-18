import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, CheckCircle2, ExternalLink, Globe, Trophy, Users, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | CEG Broker",
  description:
    "Learn about CEG Broker - Dubai's award-winning real estate brokerage and broker partner platform, backed by the CEG Group.",
};

const P = "#101b2e";
const A = "#f58c18";
const G = "#656565";
const LG = "#f8f8f8";
const BD = "#f0f0f0";

const awards = [
  {
    image: "/awards/award-golden-excellence.webp",
    title: "Best Property Broker of the Year",
    event: "8th Golden Excellence Awards, Dubai 2025",
    description:
      "Awarded for consistency, transparency and delivering superior outcomes for every client.",
  },
  {
    image: "/awards/award-chairman.jpg",
    title: "Chairman's Excellence Recognition",
    event: "CEG Group Leadership Awards",
    description:
      "Honoring visionary leadership and commitment to international investment excellence.",
  },
  {
    image: "/awards/award-mou.webp",
    title: "MOU with IFZA & Guangxi Delegation",
    event: "Cross-Border Investment Initiative, April 2025",
    description:
      "Advancing cross-border investment and trade collaboration between China and the UAE.",
  },
];

const team = [
  {
    name: "Christopher Elliott",
    role: "Managing Director",
    image: null,
    linkedin: null,
  },
  {
    name: "Mahmood Al Sadi",
    role: "Chairman & Head of Structure, UAE",
    image: "/about/mahmood-al-sadi.png",
    linkedin: "https://www.linkedin.com/in/mahmood-alsadi-861aba30",
  },
  {
    name: "Juhi Schmidl",
    role: "Head of Real Estate",
    image: null,
    linkedin: null,
  },
  {
    name: "Mariano Mikl",
    role: "Head of Business Development & Investment",
    image: "/about/mariano-mikl.png",
    linkedin: "https://www.linkedin.com/in/mariano-mikl-94a43625b",
  },
  {
    name: "Bettina Berchtold",
    role: "Head of Brand Strategy",
    image: "/about/bettina-berchtold.png",
    linkedin: null,
  },
  {
    name: "Matic Zargi",
    role: "Head of Product & Business Development",
    image: "/about/matt.png",
    linkedin: null,
  },
  {
    name: "Sven Bendig",
    role: "International Tax Expert",
    image: "/about/sven-bendig.png",
    linkedin: null,
  },
  {
    name: "Christian Beck",
    role: "Global Accounting Specialist",
    image: "/about/christian-beck.png",
    linkedin: null,
  },
  {
    name: "Tom Rohde",
    role: "Tax Consultant",
    image: "/about/tom-rohde.png",
    linkedin: null,
  },
  {
    name: "Kai Zimmer",
    role: "Client Relationship Manager",
    image: "/about/kai-zimmer.png",
    linkedin: null,
  },
  {
    name: "Rajkumari Bhati",
    role: "Marketing Specialist",
    image: "/about/rajkumari-bhati.png",
    linkedin: null,
  },
  {
    name: "Nico Rinke",
    role: "Social Media & Paid Ads Specialist",
    image: "/about/nico-rinke.png",
    linkedin: null,
  },
  {
    name: "Pallavi Sharma",
    role: "Business Development & Finance",
    image: "/about/pallavi-sharma.png",
    linkedin: null,
  },
  {
    name: "Riya Kalra",
    role: "Business Development & Operations",
    image: "/about/riya-kalra.png",
    linkedin: null,
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ═══ HERO + OUR STORY (combined) ═══ */}
      <section style={{ paddingTop: 120, paddingBottom: 48, background: LG }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          {/* Top: centered heading */}
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 16px",
                borderRadius: 9999,
                background: "rgba(245,140,24,0.08)",
                border: "1px solid rgba(245,140,24,0.25)",
                color: A,
                fontSize: 14,
                marginBottom: 20,
              }}
            >
              <Trophy size={14} />
              <span style={{ fontWeight: 600 }}>#1 Award-Winning Broker</span>
            </div>
            <h1
              style={{
                fontSize: "clamp(26px, 4vw, 48px)",
                fontWeight: 700,
                color: P,
                lineHeight: 1.15,
              }}
            >
              Built from Entrepreneurs Who{" "}
              <span style={{ color: A }}>Think Bigger</span>
            </h1>
            <p
              style={{
                color: G,
                fontSize: 16,
                maxWidth: 620,
                margin: "12px auto 0",
                lineHeight: 1.6,
              }}
            >
              We are the team that turns global ambition into real results.
              Whether you are an entrepreneur, investor, or broker partner, we
              are here to make it happen.
            </p>
          </div>

          {/* 2-col: Story + Image */}
          <div
            className="grid grid-cols-1 lg:grid-cols-2"
            style={{ gap: 40, alignItems: "center" }}
          >
            <div>
              <p style={{ color: G, lineHeight: 1.7, marginBottom: 12 }}>
                We are an internationally recognized investment group built
                around a single belief: serious investors and entrepreneurs
                deserve a serious partner, a real team, with real expertise,
                that stays with you across every stage of your journey.
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {[
                  "10,000+ entrepreneurs served worldwide",
                  "EUR 10M+ in investments facilitated",
                  "1,200+ active clients globally",
                  "5 specialist businesses under one roof",
                ].map((item) => (
                  <li
                    key={item}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 10,
                      marginBottom: 8,
                    }}
                  >
                    <CheckCircle2
                      size={16}
                      style={{ color: A, flexShrink: 0, marginTop: 3 }}
                    />
                    <span style={{ color: G, lineHeight: 1.6, fontSize: 15 }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              style={{
                borderRadius: 16,
                overflow: "hidden",
                aspectRatio: "4/3",
                position: "relative",
                boxShadow: "0 20px 60px rgba(0,0,0,0.1)",
              }}
            >
              <Image
                src="/about/who-we-are.jpg"
                alt="CEG Group team collaborating on international investment strategy"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══ AWARDS & RECOGNITION ═══ */}
      <section style={{ padding: "64px 0", background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p
              style={{
                fontSize: 13,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: A,
                marginBottom: 12,
              }}
            >
              Awards & Recognition
            </p>
            <h2
              style={{
                fontSize: "clamp(28px, 4vw, 40px)",
                fontWeight: 700,
                color: P,
                marginBottom: 8,
              }}
            >
              Award-Winning Excellence
            </h2>
            <p
              style={{
                color: G,
                fontSize: 16,
                maxWidth: 600,
                margin: "0 auto",
                lineHeight: 1.6,
              }}
            >
              Recognized globally for our commitment to transparency,
              consistency, and delivering superior outcomes for every client.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 24 }}>
            {awards.map((award) => (
              <div
                key={award.title}
                style={{
                  borderRadius: 16,
                  border: `1px solid ${BD}`,
                  background: "#fff",
                  overflow: "hidden",
                  transition: "box-shadow 0.3s, border-color 0.3s",
                }}
                className="hover:shadow-lg hover:border-orange-200"
              >
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "16/10",
                    overflow: "hidden",
                    background: LG,
                  }}
                >
                  <Image
                    src={award.image}
                    alt={award.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div style={{ padding: 24 }}>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "4px 12px",
                      borderRadius: 9999,
                      background: "rgba(245,140,24,0.08)",
                      color: A,
                      fontSize: 12,
                      fontWeight: 600,
                      marginBottom: 12,
                    }}
                  >
                    <Trophy size={12} />
                    {award.event}
                  </div>
                  <h3
                    style={{
                      fontSize: 18,
                      fontWeight: 700,
                      color: P,
                      marginBottom: 8,
                    }}
                  >
                    {award.title}
                  </h3>
                  <p style={{ color: G, fontSize: 14, lineHeight: 1.7 }}>
                    {award.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TEAM ═══ */}
      <section style={{ padding: "64px 0", background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p
              style={{
                fontSize: 13,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: A,
                marginBottom: 12,
              }}
            >
              Our People
            </p>
            <h2
              style={{
                fontSize: "clamp(28px, 4vw, 40px)",
                fontWeight: 700,
                color: P,
              }}
            >
              The Experts Behind Every Result
            </h2>
            <p
              style={{
                color: G,
                fontSize: 16,
                maxWidth: 600,
                margin: "16px auto 0",
                lineHeight: 1.6,
              }}
            >
              A diverse team of international specialists united by one shared
              commitment: your success.
            </p>
          </div>

          <div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
            style={{ gap: 20 }}
          >
            {team.map((member) => (
              <div
                key={member.name}
                style={{
                  borderRadius: 16,
                  border: `1px solid ${BD}`,
                  background: "#fff",
                  overflow: "hidden",
                  textAlign: "center",
                  transition: "box-shadow 0.3s, border-color 0.3s",
                }}
                className="hover:shadow-lg hover:border-orange-200"
              >
                {/* Photo */}
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: 200,
                    background: `linear-gradient(135deg, rgba(16,27,46,0.05), rgba(245,140,24,0.05))`,
                    overflow: "hidden",
                  }}
                >
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <span
                        style={{
                          fontSize: 36,
                          fontWeight: 700,
                          color: "rgba(245,140,24,0.25)",
                        }}
                      >
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div style={{ padding: 16 }}>
                  <h3
                    style={{
                      fontSize: 15,
                      fontWeight: 700,
                      color: P,
                      marginBottom: 4,
                    }}
                  >
                    {member.name}
                  </h3>
                  <p style={{ color: G, fontSize: 13 }}>{member.role}</p>
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        color: A,
                        fontSize: 13,
                        marginTop: 8,
                        textDecoration: "none",
                        fontWeight: 500,
                      }}
                    >
                      <ExternalLink size={14} />
                      Connect
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FINAL CTA ═══ */}
      <section style={{ padding: "64px 0", background: LG }}>
        <div
          style={{
            maxWidth: 800,
            margin: "0 auto",
            padding: "0 24px",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 40px)",
              fontWeight: 700,
              color: P,
            }}
          >
            Ready to Join Our Growing Community?
          </h2>
          <p
            style={{
              color: G,
              fontSize: 18,
              maxWidth: 640,
              margin: "16px auto 32px",
              lineHeight: 1.6,
            }}
          >
            Schedule a free consultation and discover how CEG Group can transform
            your international business strategy.
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 16,
            }}
          >
            <Link
              href="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: A,
                color: "#fff",
                fontSize: 16,
                fontWeight: 600,
                padding: "14px 32px",
                borderRadius: 9999,
                textDecoration: "none",
              }}
            >
              Get in Touch <ArrowRight size={18} />
            </Link>
            <Link
              href="/apply"
              style={{
                padding: "14px 32px",
                background: P,
                color: "#fff",
                fontWeight: 600,
                fontSize: 16,
                borderRadius: 9999,
                textDecoration: "none",
              }}
            >
              Apply as Broker
            </Link>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "CEG Group",
        alternateName: "CEG Broker",
        url: "https://cegbroker.com",
        description: "Dubai real estate broker partner platform with 400+ developer partners.",
        foundingDate: "2020",
        areaServed: "Dubai, UAE",
        award: "Best Property Broker of the Year | 8th Golden Excellence Awards Dubai 2025",
        contactPoint: { "@type": "ContactPoint", email: "broker@ceg.ag", contactType: "sales" },
      }) }} />
    </>
  );
}
