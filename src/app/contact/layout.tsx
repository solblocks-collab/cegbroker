import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact CEG Broker | Dubai Real Estate Broker Support",
  description: "Get in touch with the CEG Broker team. Phone: +971 50 594 2726, Email: broker@ceg.ag. Dubai-based support for international broker partners.",
  keywords: "contact CEG Broker, Dubai broker support, CEG Broker phone, CEG Broker email",
  openGraph: {
    title: "Contact CEG Broker | Dubai Real Estate Broker Support",
    description: "Get in touch with the CEG Broker team. Dubai-based support for international broker partners.",
    type: "website",
    url: "https://cegbroker.com/contact",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
