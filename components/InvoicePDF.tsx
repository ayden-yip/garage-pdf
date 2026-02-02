"use client";

/* eslint-disable jsx-a11y/alt-text */
import {
  Document,
  Page,
  Text,
  View,
  Image,
  StyleSheet,
  Font,
  Link,
} from "@react-pdf/renderer";
import { ParsedListing } from "@/lib/types";
import { formatPrice, generateInvoiceNumber, formatDate } from "@/lib/format";

Font.register({
  family: "Inter",
  fonts: [
    {
      src: "https://fonts.gstatic.com/s/inter/v18/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuLyfAZ9hjQ.ttf",
      fontWeight: 400,
    },
    {
      src: "https://fonts.gstatic.com/s/inter/v18/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuI6fAZ9hjQ.ttf",
      fontWeight: 600,
    },
    {
      src: "https://fonts.gstatic.com/s/inter/v18/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuFuYAZ9hjQ.ttf",
      fontWeight: 700,
    },
  ],
});

const ORANGE = "#f97316";
const DARK = "#111827";
const GRAY = "#6b7280";
const LIGHT_GRAY = "#f3f4f6";
const BORDER = "#e5e7eb";

const styles = StyleSheet.create({
  page: {
    fontFamily: "Inter",
    fontSize: 10,
    color: DARK,
    padding: 40,
    paddingBottom: 60,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 2,
    borderBottomColor: ORANGE,
  },
  headerLeft: {
    flexDirection: "column",
  },
  logo: {
    fontSize: 22,
    fontWeight: 700,
    color: ORANGE,
    letterSpacing: -0.5,
  },
  logoSub: {
    fontSize: 8,
    color: GRAY,
    marginTop: 2,
  },
  headerRight: {
    alignItems: "flex-end",
  },
  invoiceTitle: {
    fontSize: 28,
    fontWeight: 700,
    color: DARK,
    letterSpacing: -1,
  },
  invoiceMeta: {
    fontSize: 9,
    color: GRAY,
    marginTop: 2,
  },

  vehicleSection: {
    flexDirection: "row",
    marginBottom: 20,
    gap: 16,
  },
  vehicleImage: {
    width: 200,
    height: 140,
    borderRadius: 6,
    objectFit: "cover",
  },
  vehicleInfo: {
    flex: 1,
    justifyContent: "center",
  },
  vehicleTitle: {
    fontSize: 16,
    fontWeight: 700,
    color: DARK,
    marginBottom: 6,
  },
  vehicleDetail: {
    fontSize: 9,
    color: GRAY,
    marginBottom: 3,
  },
  vehiclePrice: {
    fontSize: 20,
    fontWeight: 700,
    color: ORANGE,
    marginTop: 8,
  },

  descriptionSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: 700,
    color: DARK,
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  descriptionText: {
    fontSize: 9,
    color: GRAY,
    lineHeight: 1.5,
  },

  specsSection: {
    marginBottom: 20,
  },
  specsTable: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 4,
  },
  specsRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },
  specsRowLast: {
    flexDirection: "row",
  },
  specsRowAlt: {
    backgroundColor: LIGHT_GRAY,
  },
  specsLabel: {
    width: "40%",
    padding: 8,
    fontSize: 9,
    fontWeight: 600,
    color: DARK,
  },
  specsValue: {
    width: "60%",
    padding: 8,
    fontSize: 9,
    color: GRAY,
  },

  pricingSection: {
    marginBottom: 24,
    alignItems: "flex-end",
  },
  pricingBox: {
    width: 240,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 4,
  },
  pricingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },
  pricingLabel: {
    fontSize: 9,
    color: GRAY,
  },
  pricingValue: {
    fontSize: 9,
    fontWeight: 600,
    color: DARK,
  },
  pricingTotal: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    backgroundColor: DARK,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
  pricingTotalLabel: {
    fontSize: 11,
    fontWeight: 700,
    color: "#ffffff",
  },
  pricingTotalValue: {
    fontSize: 11,
    fontWeight: 700,
    color: ORANGE,
  },

  footer: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
    borderTopWidth: 1,
    borderTopColor: BORDER,
    paddingTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  footerText: {
    fontSize: 8,
    color: GRAY,
  },
  footerLink: {
    fontSize: 8,
    color: ORANGE,
    textDecoration: "none",
  },
});

interface InvoicePDFProps {
  listing: ParsedListing;
  imageDataUrl?: string;
}

export default function InvoicePDF({ listing, imageDataUrl }: InvoicePDFProps) {
  const invoiceNumber = generateInvoiceNumber(listing.id);
  const invoiceDate = formatDate();
  const specsEntries = Object.entries(listing.specs);
  const listingUrl = `https://www.shopgarage.com/listing/${listing.id}`;

  return (
    <Document>
      <Page size="LETTER" style={styles.page}>

        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.logo}>GARAGE</Text>
            <Text style={styles.logoSub}>
              America&apos;s marketplace for emergency vehicles
            </Text>
          </View>
          <View style={styles.headerRight}>
            <Text style={styles.invoiceTitle}>INVOICE</Text>
            <Text style={styles.invoiceMeta}>{invoiceNumber}</Text>
            <Text style={styles.invoiceMeta}>{invoiceDate}</Text>
          </View>
        </View>


        <View style={styles.vehicleSection}>
          {imageDataUrl && (
            <Image style={styles.vehicleImage} src={imageDataUrl} />
          )}
          <View style={styles.vehicleInfo}>
            <Text style={styles.vehicleTitle}>{listing.title}</Text>
            <Text style={styles.vehicleDetail}>
              Year: {listing.year} | Brand: {listing.brand}
            </Text>
            <Text style={styles.vehicleDetail}>
              Category: {listing.category}
            </Text>
            <Text style={styles.vehicleDetail}>
              Location: {listing.state}
            </Text>
            <Text style={styles.vehicleDetail}>
              Status: {listing.status}
            </Text>
            {listing.vin && (
              <Text style={styles.vehicleDetail}>VIN: {listing.vin}</Text>
            )}
            <Text style={styles.vehiclePrice}>
              {formatPrice(listing.price)}
            </Text>
          </View>
        </View>


        {listing.description && (
          <View style={styles.descriptionSection}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.descriptionText}>{listing.description}</Text>
          </View>
        )}


        {specsEntries.length > 0 && (
          <View style={styles.specsSection}>
            <Text style={styles.sectionTitle}>Specifications</Text>
            <View style={styles.specsTable}>
              {specsEntries.map(([label, value], i) => (
                <View
                  key={label}
                  style={[
                    i < specsEntries.length - 1
                      ? styles.specsRow
                      : styles.specsRowLast,
                    i % 2 === 1 ? styles.specsRowAlt : {},
                  ]}
                >
                  <Text style={styles.specsLabel}>{label}</Text>
                  <Text style={styles.specsValue}>{value}</Text>
                </View>
              ))}
            </View>
          </View>
        )}


        <View style={styles.pricingSection}>
          <View style={styles.pricingBox}>
            <View style={styles.pricingRow}>
              <Text style={styles.pricingLabel}>
                {listing.isAuction ? "Current Bid" : "Listing Price"}
              </Text>
              <Text style={styles.pricingValue}>
                {formatPrice(listing.price)}
              </Text>
            </View>
            <View style={styles.pricingRow}>
              <Text style={styles.pricingLabel}>Shipping</Text>
              <Text style={styles.pricingValue}>Contact for quote</Text>
            </View>
            <View style={styles.pricingTotal}>
              <Text style={styles.pricingTotalLabel}>TOTAL</Text>
              <Text style={styles.pricingTotalValue}>
                {formatPrice(listing.price)}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.footer} fixed>
          <Text style={styles.footerText}>
            Generated via Garage | {invoiceNumber} | {invoiceDate}
          </Text>
          <Link style={styles.footerLink} src={listingUrl}>
            View listing on shopgarage.com
          </Link>
        </View>
      </Page>
    </Document>
  );
}
