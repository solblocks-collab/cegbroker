import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://cegbroker.com"),
  title: "CEG Broker | Broker Partner Platform for Dubai Real Estate",
  description:
    "Earn commission by offering Dubai real estate to your clients. Access live deals, market intelligence, and sales tools, without sourcing deals yourself.",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    siteName: "CEG Broker",
    title: "CEG Broker | Broker Partner Platform for Dubai Real Estate",
    type: "website",
    url: "https://cegbroker.com",
    description:
      "Earn commission by offering Dubai real estate to your clients. Access live deals, market intelligence, and sales tools.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CEG Broker | Broker Partner Platform for Dubai Real Estate",
    description: "Access 127+ premium Dubai investment properties, earn 50% commission. Free to join.",
  },
  alternates: {
    canonical: "https://cegbroker.com",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: {
    google: "placeholder-add-real-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-US" className="antialiased">
      <head>
        <meta name="theme-color" content="#101b2e" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body
        style={{
          fontFamily: '"Inter", system-ui, -apple-system, sans-serif',
          backgroundColor: "#fff",
          color: "#101b2e",
          margin: 0,
          padding: 0,
          overflowX: "hidden",
        }}
      >
        <Header />
        <main style={{ minHeight: "100vh" }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
