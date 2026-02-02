"use client";

import { useState } from "react";
import Image from "next/image";
import { ParsedListing, ListingResponse } from "@/lib/types";
import { parseListing, formatPrice } from "@/lib/format";
import PDFDownloadButton from "./PDFDownloadButton";

function extractListingId(input: string): string | null {
  const uuidPattern =
    /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;

  const match = input.match(uuidPattern);
  return match ? match[0] : null;
}

export default function InvoiceForm() {
  const [url, setUrl] = useState("");
  const [listing, setListing] = useState<ParsedListing | null>(null);
  const [imageDataUrl, setImageDataUrl] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setListing(null);
    setImageDataUrl(undefined);
    setLoading(true);

    const id = extractListingId(url);
    if (!id) {
      setError(
        "Could not find a valid listing ID. Please paste a full Garage listing URL."
      );
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`/api/listing?id=${encodeURIComponent(id)}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to fetch listing");
      }

      const parsed = parseListing(data as ListingResponse);
      setListing(parsed);

      if (parsed.imageUrls.length > 0) {
        try {
          const imgRes = await fetch(
            `/api/image-proxy?url=${encodeURIComponent(parsed.imageUrls[0])}`
          );
          if (imgRes.ok) {
            const blob = await imgRes.blob();
            const reader = new FileReader();
            reader.onloadend = () => {
              setImageDataUrl(reader.result as string);
            };
            reader.readAsDataURL(blob);
          }
        } catch {
          //Generate without image if this fails 
        }
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">

      <form onSubmit={handleSubmit} className="mb-8">
        <label
          htmlFor="listing-url"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Garage Listing URL
        </label>
        <div className="flex gap-3">
          <input
            id="listing-url"
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://www.shopgarage.com/listing/..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
          />
          <button
            type="submit"
            disabled={loading || !url.trim()}
            className="bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white font-semibold px-6 py-3 rounded-lg transition-colors whitespace-nowrap"
          >
            {loading ? "Loading..." : "Generate"}
          </button>
        </div>
        <p className="mt-2 text-xs text-gray-500">
          Paste any fire truck listing URL from{" "}
          <a
            href="https://www.shopgarage.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-orange-500 hover:underline"
          >
            shopgarage.com
          </a>
        </p>
      </form>


      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}


      {listing && (
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">

          <div className="p-6">
            <div className="flex gap-5">
              {listing.imageUrls.length > 0 && (
                <div className="relative w-48 h-36 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                  <Image
                    src={listing.imageUrls[0]}
                    alt={listing.title}
                    fill
                    className="object-cover"
                    sizes="192px"
                  />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  {listing.title}
                </h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-700">
                    {listing.category}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                    {listing.status}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                    {listing.state}
                  </span>
                </div>
                <p className="text-2xl font-bold text-orange-500">
                  {formatPrice(listing.price)}
                </p>
                {Object.entries(listing.specs).length > 0 && (
                  <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1">
                    {Object.entries(listing.specs)
                      .slice(0, 6)
                      .map(([label, value]) => (
                        <p
                          key={label}
                          className="text-xs text-gray-500 truncate"
                        >
                          <span className="font-medium text-gray-700">
                            {label}:
                          </span>{" "}
                          {value}
                        </p>
                      ))}
                  </div>
                )}
              </div>
            </div>
          </div>


          <div className="border-t border-gray-200 p-4 bg-gray-50">
            <PDFDownloadButton
              listing={listing}
              imageDataUrl={imageDataUrl}
            />
          </div>
        </div>
      )}
    </div>
  );
}
