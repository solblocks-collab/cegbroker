export function formatAED(amount: number): string {
  return `AED ${amount.toLocaleString("en-US")}`;
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}

export function bedroomLabel(bedrooms: number): string {
  return bedrooms === 0 ? "Studio" : `${bedrooms} BR`;
}
