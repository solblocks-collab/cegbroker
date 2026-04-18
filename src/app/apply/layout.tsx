import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Apply as a Dubai Real Estate Broker Partner | CEG Broker",
  description: "Register free as a CEG Broker partner. Access 127+ premium Dubai investment properties, earn 50% commission on every deal. Go live in 48 hours, no upfront cost.",
  keywords: "apply broker Dubai, real estate broker registration, Dubai property broker, CEG Broker apply, broker partner program",
  openGraph: {
    title: "Apply as a Dubai Real Estate Broker Partner | CEG Broker",
    description: "Register free as a CEG Broker partner. Access 127+ premium Dubai investment properties, earn 50% commission on every deal.",
    type: "website",
    url: "https://cegbroker.com/apply",
  },
};

export default function ApplyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
