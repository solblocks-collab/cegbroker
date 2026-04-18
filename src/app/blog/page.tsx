import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | CEG Broker | Dubai Real Estate Insights & Investment Strategies",
  description: "Expert insights on Dubai real estate: rental yields, ROI analysis, Golden Visa updates, area guides, and investment strategies for brokers and investors.",
};

const P = "#101b2e";
const A = "#f58c18";
const G = "#656565";

const posts = [
  {
    category: "Market Insight",
    color: "#16a34a",
    bg: "#f0fdf4",
    title: "Dubai Yield Report Q1 2026",
    desc: "A comprehensive breakdown of Dubai's top-performing areas ranked by gross rental yield, average price per sqft, and occupancy rates for Q1 2026.",
    slug: "/blog/dubai-yield-report-q1-2026",
    date: "Mar 28, 2026",
  },
  {
    category: "Investment Strategy",
    color: "#d97706",
    bg: "#fffbeb",
    title: "Golden Visa: The Broker's Guide",
    desc: "Everything brokers need to know about UAE's Golden Visa through real estate: qualifying thresholds, eligible property types, and how to pitch it to clients.",
    slug: "/blog/golden-visa-brokers-guide",
    date: "Mar 24, 2026",
  },
  {
    category: "Market Insight",
    color: "#16a34a",
    bg: "#f0fdf4",
    title: "Best Areas to Watch in 2026",
    desc: "Where prices and demand are rising fastest across Dubai, data-driven analysis of emerging neighborhoods with the highest capital appreciation potential.",
    slug: "/blog/best-areas-to-watch-2026",
    date: "Mar 20, 2026",
  },
  {
    category: "Investment Strategy",
    color: "#d97706",
    bg: "#fffbeb",
    title: "Airbnb vs Long-Term: Which Earns More?",
    desc: "A side-by-side comparison of short-term holiday rental vs traditional long-term leasing, broken down by area, property type, and net yield.",
    slug: "/blog/airbnb-vs-long-term-rental",
    date: "Mar 16, 2026",
  },
];

export default function BlogPage() {
  return (
    <>
      <section style={{ paddingTop: 128, paddingBottom: 56, background: "#fff" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
          <p style={{ fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: A, marginBottom: 12 }}>
            Insights
          </p>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 700, color: P, lineHeight: 1.15 }}>
            Market Intelligence & <span style={{ color: A }}>Strategy</span>
          </h1>
          <p style={{ color: G, fontSize: 18, maxWidth: 640, margin: "16px auto 0", lineHeight: 1.6 }}>
            Data-driven insights and proven strategies to help you close more deals in Dubai real estate.
          </p>
        </div>
      </section>

      {/* Category Filters */}
      <section style={{ background: "#fff", borderBottom: "1px solid #f0f0f0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div className="flex flex-wrap gap-3" style={{ padding: "16px 0" }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#fff", background: P, padding: "6px 16px", borderRadius: 9999 }}>All Posts</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#16a34a", background: "#f0fdf4", border: "1px solid #dcfce7", padding: "6px 16px", borderRadius: 9999 }}>Market Insight</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#d97706", background: "#fffbeb", border: "1px solid #fef3c7", padding: "6px 16px", borderRadius: 9999 }}>Investment Strategy</span>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section style={{ padding: "56px 0", background: "#f8f8f8" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={post.slug}
                style={{
                  display: "block",
                  background: "#fff",
                  border: "1px solid #f0f0f0",
                  borderRadius: 16,
                  padding: 28,
                  textDecoration: "none",
                  transition: "box-shadow 0.2s",
                }}
              >
                <div className="flex items-center justify-between" style={{ marginBottom: 16 }}>
                  <span style={{ fontSize: 11, fontWeight: 600, color: post.color, background: post.bg, padding: "4px 12px", borderRadius: 9999 }}>
                    {post.category}
                  </span>
                  <span style={{ fontSize: 12, color: G }}>{post.date}</span>
                </div>
                <h2 style={{ fontSize: 20, fontWeight: 700, color: P, marginBottom: 8, lineHeight: 1.3 }}>
                  {post.title}
                </h2>
                <p style={{ fontSize: 14, color: G, lineHeight: 1.7, marginBottom: 16 }}>
                  {post.desc}
                </p>
                <span className="inline-flex items-center gap-1" style={{ fontSize: 13, fontWeight: 600, color: A }}>
                  Read more <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
