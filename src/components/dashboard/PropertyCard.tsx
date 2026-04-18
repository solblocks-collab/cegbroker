import Link from "next/link";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { Property } from "@/types/property";
import { formatAED, formatPercent, bedroomLabel } from "@/lib/format";
import { P, A, G } from "@/lib/constants";

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <div style={{ border: "1px solid #f0f0f0", borderRadius: 16, background: "#fff", overflow: "hidden" }}>
      {/* Property Image */}
      <div style={{ position: "relative", aspectRatio: "16/10", background: "#f0f0f0" }}>
        <Image
          src={property.image}
          alt={property.name}
          fill
          className="object-cover"
        />
        {/* Overlay badges */}
        <div style={{ position: "absolute", top: 12, left: 12, display: "flex", gap: 6 }}>
          <span style={{ fontSize: 11, fontWeight: 600, color: "#fff", background: "rgba(16,27,46,0.75)", backdropFilter: "blur(4px)", padding: "4px 10px", borderRadius: 9999 }}>
            {property.type}
          </span>
          {property.hot && (
            <span style={{ fontSize: 11, fontWeight: 600, color: "#fff", background: "rgba(234,88,12,0.85)", padding: "4px 10px", borderRadius: 9999 }}>
              Hot
            </span>
          )}
        </div>
        <div style={{ position: "absolute", top: 12, right: 12 }}>
          <span style={{ fontSize: 11, fontWeight: 600, color: "#fff", background: "rgba(16,27,46,0.75)", backdropFilter: "blur(4px)", padding: "4px 10px", borderRadius: 9999 }}>
            {property.category}
          </span>
        </div>
        {/* Price overlay */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent, rgba(0,0,0,0.6))", padding: "24px 14px 10px" }}>
          <p style={{ fontSize: 16, fontWeight: 700, color: "#fff" }}>{formatAED(property.price)}</p>
        </div>
      </div>

      {/* Card Body */}
      <div style={{ padding: 14 }}>
        {/* Name & Location */}
        <h3 style={{ fontWeight: 700, color: P, marginBottom: 2, fontSize: 15 }}>{property.name}</h3>
        <p style={{ fontSize: 12, color: G, marginBottom: 2 }}>{property.developer}</p>
        <p className="flex items-center gap-1" style={{ fontSize: 12, color: G, marginBottom: 10 }}>
          <MapPin size={11} /> {property.area} &middot; {bedroomLabel(property.bedrooms)} &middot; {property.sizeSqft.toLocaleString()} sqft
        </p>

        {/* Key Metrics */}
        <div className="grid grid-cols-3 gap-2" style={{ marginBottom: 12 }}>
          <div style={{ background: "#f8f8f8", borderRadius: 8, padding: "6px 8px", textAlign: "center" }}>
            <p style={{ fontSize: 9, color: G, textTransform: "uppercase", letterSpacing: "0.05em" }}>ROI</p>
            <p style={{ fontSize: 13, fontWeight: 700, color: "#16a34a" }}>{formatPercent(property.roi)}</p>
          </div>
          <div style={{ background: "#f8f8f8", borderRadius: 8, padding: "6px 8px", textAlign: "center" }}>
            <p style={{ fontSize: 9, color: G, textTransform: "uppercase", letterSpacing: "0.05em" }}>Yield</p>
            <p style={{ fontSize: 13, fontWeight: 700, color: P }}>{formatPercent(property.rentalYield)}</p>
          </div>
          <div style={{ background: "#f8f8f8", borderRadius: 8, padding: "6px 8px", textAlign: "center" }}>
            <p style={{ fontSize: 9, color: G, textTransform: "uppercase", letterSpacing: "0.05em" }}>Plan</p>
            <p style={{ fontSize: 13, fontWeight: 700, color: P }}>{property.paymentPlan}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link href={`/dashboard/property/${property.id}`} className="flex-1" style={{ display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600, color: A, border: "1px solid rgba(245,140,24,0.2)", borderRadius: 8, padding: "8px 0", textDecoration: "none" }}>
            Details
          </Link>
          <button className="flex-1" style={{ fontSize: 12, fontWeight: 600, color: "#fff", background: A, borderRadius: 8, padding: "8px 0", cursor: "pointer", border: "none" }}>
            Submit Interest
          </button>
        </div>
      </div>
    </div>
  );
}
