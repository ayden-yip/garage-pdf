export interface ListingAttribute {
  id: string;
  createdAt: string;
  updatedAt: string;
  listingId: string;
  categoryAttributeId: string;
  value: string;
}

export interface ListingAddress {
  state: string;
}

export interface ListingCategory {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  slug: string;
  parentCategoryId: string;
}

export interface ListingResponse {
  id: string;
  secondaryId: number;
  status: string;
  tags: string[];
  deliveryMethod: string;
  createdAt: string;
  updatedAt: string;
  listingTitle: string;
  listingDescription: string;
  sellingPrice: number;
  estimatedPriceMin: number | null;
  estimatedPriceMax: number | null;
  appraisedPrice: number | null;
  imageUrls: string[];
  itemBrand: string;
  itemAge: number;
  itemLength: number | null;
  itemWidth: number | null;
  itemHeight: number | null;
  itemWeight: number | null;
  isAuction: boolean;
  expirationDate: string | null;
  auctionStartingPrice: number | null;
  vin: string | null;
  categoryId: string;
  isPickupAvailable: boolean;
  userId: string;
  partnershipId: string | null;
  addressId: string;
  ListingAttribute: ListingAttribute[];
  address: ListingAddress;
  category: ListingCategory;
  categories: string[];
}

export interface ParsedListing {
  id: string;
  title: string;
  description: string;
  price: number;
  imageUrls: string[];
  brand: string;
  year: number;
  state: string;
  category: string;
  isAuction: boolean;
  status: string;
  weight: number | null;
  vin: string | null;
  specs: Record<string, string>;
}
