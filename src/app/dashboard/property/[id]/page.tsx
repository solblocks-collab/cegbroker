"use client";

import { use, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  Building2,
  Calendar,
  CheckCircle,
  Maximize,
  MapPin,
  Navigation,
  Shield,
  Star,
} from "lucide-react";
import { properties } from "@/data/properties";
import { formatAED, formatPercent, bedroomLabel } from "@/lib/format";
import { P, A, G } from "@/lib/constants";
import PropertyCard from "@/components/dashboard/PropertyCard";

export default function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [loggedIn, setLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("ceg_broker_logged_in");
    if (isLoggedIn === "true") setLoggedIn(true);
    setLoading(false);
  }, []);

  if (loading) return <div style={{ background: "#f8f8f8", minHeight: "100vh" }} />;
  if (!loggedIn) {
    return (
      <div style={{ minHeight: "100vh", paddingTop: 120, textAlign: "center" }}>
        <p style={{ color: G, fontSize: 16 }}>Please <Link href="/dashboard" style={{ color: A, fontWeight: 600 }}>log in</Link> to view property details.</p>
      </div>
    );
  }

  const property = properties.find((p) => p.id === id);
  if (!property) {
    return (
      <div style={{ minHeight: "100vh", paddingTop: 120, textAlign: "center" }}>
        <p style={{ color: G, fontSize: 16, marginBottom: 16 }}>Property not found.</p>
        <Link href="/dashboard" style={{ color: A, fontWeight: 600, textDecoration: "none" }}>Back to Dashboard</Link>
      </div>
    );
  }

  const related = properties.filter((p) => p.id !== property.id && (p.area === property.area || p.type === property.type)).slice(0, 3);

  return (
    <div style={{ background: "#f8f8f8", minHeight: "100vh", paddingTop: 80 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "32px 24px" }}>
        {/* Back Link */}
        <Link href="/dashboard" className="inline-flex items-center gap-2" style={{ fontSize: 13, fontWeight: 600, color: A, textDecoration: "none", marginBottom: 24, display: "inline-flex" }}>
          <ArrowLeft size={14} /> Back to Marketplace
        </Link>

        {/* ─── Hero Image Section ─── */}
        <div style={{ borderRadius: 20, overflow: "hidden", marginBottom: 24, position: "relative", aspectRatio: "21/9", background: "#e0e0e0" }}>
          <Image src={property.image} alt={property.name} fill className="object-cover" priority />
          {/* Overlay gradient */}
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent 30%, rgba(0,0,0,0.7))", padding: "60px 32px 28px" }}>
            <div className="flex flex-wrap items-center gap-3" style={{ marginBottom: 12 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: "#fff", background: "rgba(245,140,24,0.9)", padding: "4px 14px", borderRadius: 9999 }}>{property.type}</span>
              {property.hot && <span style={{ fontSize: 12, fontWeight: 600, color: "#fff", background: "rgba(234,88,12,0.9)", padding: "4px 14px", borderRadius: 9999 }}>Hot Deal</span>}
              <span style={{ fontSize: 12, fontWeight: 500, color: "#fff", background: "rgba(255,255,255,0.15)", backdropFilter: "blur(4px)", padding: "4px 14px", borderRadius: 9999 }}>{property.category}</span>
            </div>
            <h1 style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, color: "#fff", marginBottom: 4 }}>{property.name}</h1>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.8)", marginBottom: 4 }}>{property.developer}</p>
            <p className="flex items-center gap-1" style={{ fontSize: 14, color: "rgba(255,255,255,0.7)" }}>
              <MapPin size={14} /> {property.area}
            </p>
          </div>
        </div>

        {/* ─── Two Column Layout ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" style={{ marginBottom: 32 }}>

          {/* ─── Left Column: Property Details ─── */}
          <div className="lg:col-span-2" style={{ display: "flex", flexDirection: "column", gap: 24 }}>

            {/* Overview Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { icon: BedDouble, label: "Bedrooms", value: bedroomLabel(property.bedrooms) },
                { icon: Bath, label: "Bathrooms", value: `${property.bathrooms}` },
                { icon: Maximize, label: "Size", value: `${property.sizeSqft.toLocaleString()} sqft` },
                { icon: Calendar, label: "Handover", value: property.handoverDate || "Ready Now" },
              ].map((item) => (
                <div key={item.label} style={{ background: "#fff", border: "1px solid #f0f0f0", borderRadius: 14, padding: 18, textAlign: "center" }}>
                  <item.icon size={22} style={{ color: A, margin: "0 auto 8px" }} />
                  <p style={{ fontSize: 11, color: G, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>{item.label}</p>
                  <p style={{ fontSize: 16, fontWeight: 700, color: P }}>{item.value}</p>
                </div>
              ))}
            </div>

            {/* About */}
            <div style={{ background: "#fff", border: "1px solid #f0f0f0", borderRadius: 16, padding: 28 }}>
              <h2 style={{ fontSize: 18, fontWeight: 700, color: P, marginBottom: 12 }}>About This Property</h2>
              <p style={{ fontSize: 15, color: G, lineHeight: 1.8 }}>{property.description}</p>
            </div>

            {/* Location */}
            <div style={{ background: "#fff", border: "1px solid #f0f0f0", borderRadius: 16, padding: 28 }}>
              <div className="flex items-center gap-2" style={{ marginBottom: 12 }}>
                <MapPin size={16} style={{ color: A }} />
                <h2 style={{ fontSize: 18, fontWeight: 700, color: P }}>Location</h2>
                <span style={{ fontSize: 13, color: G, marginLeft: 4 }}>{property.area}, Dubai</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {property.locationHighlights.slice(0, 4).map((loc) => (
                  <span key={loc} style={{ fontSize: 12, color: G, background: "#f8f8f8", border: "1px solid #f0f0f0", padding: "6px 12px", borderRadius: 9999 }}>
                    {loc}
                  </span>
                ))}
              </div>
            </div>

            {/* Amenities & Features */}
            <div style={{ background: "#fff", border: "1px solid #f0f0f0", borderRadius: 16, padding: 28 }}>
              <div className="flex items-center gap-2" style={{ marginBottom: 16 }}>
                <Star size={18} style={{ color: A }} />
                <h2 style={{ fontSize: 18, fontWeight: 700, color: P }}>Amenities & Features</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {property.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-3" style={{ padding: "10px 14px", background: "#f8f8f8", borderRadius: 10 }}>
                    <CheckCircle size={14} style={{ color: "#16a34a", flexShrink: 0 }} />
                    <span style={{ fontSize: 13, color: P, fontWeight: 500 }}>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Investment Highlights */}
            <div style={{ background: "#fff", border: "1px solid #f0f0f0", borderRadius: 16, padding: 28 }}>
              <div className="flex items-center gap-2" style={{ marginBottom: 16 }}>
                <Shield size={18} style={{ color: A }} />
                <h2 style={{ fontSize: 18, fontWeight: 700, color: P }}>Investment Highlights</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div style={{ background: "#f0fdf4", border: "1px solid #dcfce7", borderRadius: 12, padding: 20 }}>
                  <p style={{ fontSize: 12, color: "#16a34a", fontWeight: 600, marginBottom: 4 }}>Estimated ROI</p>
                  <p style={{ fontSize: 28, fontWeight: 800, color: "#15803d" }}>{formatPercent(property.roi)}</p>
                  <p style={{ fontSize: 12, color: "#16a34a" }}>Based on projected capital appreciation</p>
                </div>
                <div style={{ background: "#eff6ff", border: "1px solid #dbeafe", borderRadius: 12, padding: 20 }}>
                  <p style={{ fontSize: 12, color: "#2563eb", fontWeight: 600, marginBottom: 4 }}>Rental Yield</p>
                  <p style={{ fontSize: 28, fontWeight: 800, color: "#1d4ed8" }}>{formatPercent(property.rentalYield)}</p>
                  <p style={{ fontSize: 12, color: "#2563eb" }}>Gross annual rental return</p>
                </div>
                <div style={{ background: "#f8f8f8", border: "1px solid #f0f0f0", borderRadius: 12, padding: 20 }}>
                  <p style={{ fontSize: 12, color: G, fontWeight: 600, marginBottom: 4 }}>Price per sqft</p>
                  <p style={{ fontSize: 28, fontWeight: 800, color: P }}>{Math.round(property.price / property.sizeSqft).toLocaleString()}</p>
                  <p style={{ fontSize: 12, color: G }}>AED per square foot</p>
                </div>
                <div style={{ background: "#f8f8f8", border: "1px solid #f0f0f0", borderRadius: 12, padding: 20 }}>
                  <p style={{ fontSize: 12, color: G, fontWeight: 600, marginBottom: 4 }}>Payment Plan</p>
                  <p style={{ fontSize: 28, fontWeight: 800, color: P }}>{property.paymentPlan}</p>
                  <p style={{ fontSize: 12, color: G }}>{property.type === "Off-Plan" ? "Construction-linked plan" : "Full payment on transfer"}</p>
                </div>
              </div>
            </div>
          </div>

          {/* ─── Right Column: Sticky Pricing & Actions ─── */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {/* Price Card */}
            <div style={{ background: "#fff", border: "1px solid #f0f0f0", borderRadius: 16, padding: 28, position: "sticky", top: 100 }}>
              <p style={{ fontSize: 12, color: G, marginBottom: 4 }}>Price</p>
              <p style={{ fontSize: 30, fontWeight: 800, color: P, marginBottom: 2 }}>{formatAED(property.price)}</p>
              <p style={{ fontSize: 13, color: G, marginBottom: 20 }}>
                {Math.round(property.price / property.sizeSqft).toLocaleString()} AED/sqft &middot; {property.sizeSqft.toLocaleString()} sqft
              </p>

              {/* Quick Stats */}
              <div style={{ display: "flex", flexDirection: "column", gap: 0, marginBottom: 24 }}>
                {[
                  { label: "Est. ROI", value: formatPercent(property.roi), color: "#16a34a" },
                  { label: "Rental Yield", value: formatPercent(property.rentalYield), color: "#16a34a" },
                  { label: "Payment Plan", value: property.paymentPlan, color: P },
                  { label: "Type", value: property.type, color: P },
                  { label: "Category", value: property.category, color: P },
                  { label: "Bedrooms", value: bedroomLabel(property.bedrooms), color: P },
                  { label: "Bathrooms", value: `${property.bathrooms}`, color: P },
                  { label: "Handover", value: property.handoverDate || "Ready Now", color: P },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between" style={{ padding: "10px 0", borderBottom: "1px solid #f0f0f0" }}>
                    <span style={{ fontSize: 13, color: G }}>{row.label}</span>
                    <span style={{ fontSize: 14, fontWeight: 700, color: row.color }}>{row.value}</span>
                  </div>
                ))}
              </div>

              {/* Commission */}
              <div style={{ background: P, borderRadius: 12, padding: 16, marginBottom: 20 }}>
                <div className="flex items-center justify-between" style={{ marginBottom: 6 }}>
                  <span style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Your Commission</span>
                  <span style={{ fontSize: 18, fontWeight: 800, color: A }}>{formatAED(Math.round(property.price * 0.03 * 0.5))}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>3% dev commission &middot; 50% split</span>
                  <span style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>{formatAED(Math.round(property.price * 0.03))} total</span>
                </div>
              </div>

              {/* CTAs */}
              <button className="w-full inline-flex items-center justify-center gap-2" style={{ background: A, color: "#fff", border: "none", borderRadius: 9999, padding: "14px 28px", fontSize: 15, fontWeight: 600, cursor: "pointer", width: "100%", marginBottom: 10 }}>
                Submit Interest <ArrowRight size={16} />
              </button>
              <button className="w-full inline-flex items-center justify-center gap-2" style={{ background: "#fff", color: P, border: "1px solid #f0f0f0", borderRadius: 9999, padding: "14px 28px", fontSize: 15, fontWeight: 600, cursor: "pointer", width: "100%", marginBottom: 10 }}>
                Download Brochure
              </button>
              <button className="w-full inline-flex items-center justify-center gap-2" style={{ background: "#fff", color: P, border: "1px solid #f0f0f0", borderRadius: 9999, padding: "14px 28px", fontSize: 15, fontWeight: 600, cursor: "pointer", width: "100%" }}>
                Share with Client
              </button>
            </div>

            {/* Developer Info */}
            <div style={{ background: "#fff", border: "1px solid #f0f0f0", borderRadius: 16, padding: 24 }}>
              <div className="flex items-center gap-3" style={{ marginBottom: 12 }}>
                <div className="flex items-center justify-center" style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(245,140,24,0.1)" }}>
                  <Building2 size={18} style={{ color: A }} />
                </div>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 700, color: P }}>{property.developer}</p>
                  <p style={{ fontSize: 12, color: G }}>Developer</p>
                </div>
              </div>
              <p style={{ fontSize: 13, color: G, lineHeight: 1.6 }}>
                {property.area} &middot; {property.type} &middot; {property.handoverDate ? `Handover ${property.handoverDate}` : "Ready to move in"}
              </p>
            </div>
          </div>
        </div>

        {/* ─── Related Properties ─── */}
        {related.length > 0 && (
          <div style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: P, marginBottom: 16 }}>Similar Properties</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
