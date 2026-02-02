import { ATTRIBUTE_MAP, BOOLEAN_ATTRIBUTE_IDS } from "./attributes";
import { ListingResponse, ParsedListing } from "./types";

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatType(raw: string): string {
  return raw
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function formatNumber(value: string): string {
  const num = Number(value);
  return isNaN(num) ? value : num.toLocaleString("en-US");
}

export function generateInvoiceNumber(uuid: string): string {
  return `INV-${uuid.substring(0, 8).toUpperCase()}`;
}

export function formatDate(): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date());
}

export function parseListing(raw: ListingResponse): ParsedListing {
  const specs: Record<string, string> = {};

  for (const attr of raw.ListingAttribute) {
    if (BOOLEAN_ATTRIBUTE_IDS.has(attr.categoryAttributeId)) continue;

    const mapping = ATTRIBUTE_MAP[attr.categoryAttributeId];
    if (!mapping) continue;

    let displayValue = attr.value;
    if (mapping.label === "Type") {
      displayValue = formatType(attr.value);
    } else if (mapping.unit) {
      displayValue = `${formatNumber(attr.value)} ${mapping.unit}`;
    }

    specs[mapping.label] = displayValue;
  }

  return {
    id: raw.id,
    title: raw.listingTitle,
    description: raw.listingDescription,
    price: raw.sellingPrice,
    imageUrls: raw.imageUrls,
    brand: raw.itemBrand,
    year: raw.itemAge,
    state: raw.address?.state || "N/A",
    category: raw.category?.name || "Fire Apparatus",
    isAuction: raw.isAuction,
    status: raw.status,
    weight: raw.itemWeight,
    vin: raw.vin,
    specs,
  };
}
