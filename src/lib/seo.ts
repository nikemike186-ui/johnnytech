import {
  conditionLabel,
  isDevice,
  type Product,
  type StoreState,
} from "./store";

export const SITE_URL = "https://johnnytechelectronics.com";
export const OG_IMAGE_URL = `${SITE_URL}/og-image.svg`;

export const primaryDescription =
  "Shop brand-new sealed & certified pre-owned iPhones, Samsung & iPads in Harare. Verified battery health, instant trade-ins, 6-month warranty & free CBD delivery. Shop C23 Eastgate.";

export function brandForProduct(product: Product): string {
  if (product.category === "iphone") return "Apple";
  if (product.category === "samsung") return "Samsung";
  if (product.category === "ipad") return "Apple";
  return "Johnny Tech Electronics";
}

export function productDescription(product: Product): string {
  if (isDevice(product)) {
    const storage = product.storage ? ` ${product.storage}` : "";
    return `${product.model}${storage} - ${conditionLabel(product.condition)}, available from Johnny Tech Electronics in Harare, Zimbabwe.`;
  }
  return `${product.model} ${product.accessoryType} - ${product.description} Compatible with ${product.compatibleWith}.`;
}

export function createMobilePhoneStoreSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "MobilePhoneStore",
    name: "Johnny Tech Electronics",
    alternateName: "Jotechelectronics Zimbabwe",
    url: SITE_URL,
    telephone: "+263712279955",
    priceRange: "$$",
    currenciesAccepted: "USD",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shop C23 Eastgate Market, Cnr Robert Mugabe & Wynne St",
      addressLocality: "Harare",
      addressRegion: "Harare Province",
      addressCountry: "ZW",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -17.8315,
      longitude: 31.053,
    },
    areaServed: "Harare, Zimbabwe",
  };
}

export function createCatalogItemListSchema(inventory: StoreState["inventory"]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: inventory.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: product.model,
        image: OG_IMAGE_URL,
        description: productDescription(product),
        brand: {
          "@type": "Brand",
          name: brandForProduct(product),
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "USD",
          price: product.price,
          availability: product.inStock
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
          itemCondition: isDevice(product)
            ? product.condition === "new"
              ? "https://schema.org/NewCondition"
              : "https://schema.org/UsedCondition"
            : "https://schema.org/NewCondition",
        },
      },
    })),
  };
}
