import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  BatteryFull,
  BadgeCheck,
  MapPin,
  PackageCheck,
  RefreshCw,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { PhoneMockup, ProductCard } from "@/components/Shell";
import { loadStore } from "@/lib/store-api";
import {
  createCatalogItemListSchema,
  createMobilePhoneStoreSchema,
  OG_IMAGE_URL,
  primaryDescription,
  SITE_URL,
} from "@/lib/seo";

export const Route = createFileRoute("/")({
  loader: () => loadStore(),
  head: ({ loaderData }) => ({
    meta: [
      { title: "Johnny Tech Electronics | Authentic iPhones, Samsung & iPads in Harare" },
      {
        name: "description",
        content: primaryDescription,
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      {
        property: "og:title",
        content: "Johnny Tech Electronics | Authentic iPhones, Samsung & iPads in Harare",
      },
      {
        property: "og:description",
        content: primaryDescription,
      },
      { property: "og:site_name", content: "Johnny Tech Electronics" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: OG_IMAGE_URL },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:locale", content: "en_ZW" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Johnny Tech Electronics | Authentic iPhones, Samsung & iPads in Harare" },
      { name: "twitter:description", content: primaryDescription },
      { name: "twitter:image", content: OG_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(createMobilePhoneStoreSchema()),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(createCatalogItemListSchema(loaderData?.inventory ?? [])),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const { settings, inventory } = useStore();
  type QuickFilter =
    | "all"
    | "new"
    | "preowned"
    | "iphone"
    | "samsung"
    | "ipad"
    | "accessory";
  const [quickFilter, setQuickFilter] = useState<QuickFilter>("all");
  const featured = inventory.filter((p) => p.featured && p.inStock);
  const featuredPhones = featured.filter((product) => product.category !== "accessory");
  const featuredAccessories = featured.filter((product) => product.category === "accessory");
  const hero =
    featuredPhones[0] ??
    inventory.find((product) => product.category === "iphone" || product.category === "samsung");
  const trust = [
    [PackageCheck, "100% Original Parts", "Every device inspected. Zero aftermarket components."],
    [BatteryFull, "Verified Battery Health %", "Tested and shown on every listing."],
    [
      RefreshCw,
      "Instant Trade-In & Top-Up",
      "Swap your old iPhone today. Pay only the difference.",
    ],
    [
      ShieldCheck,
      "Factory Sealed Warranty",
      "Brand-new units ship sealed with full Apple warranty.",
    ],
    [BadgeCheck, "6 Months Warranty", "Added confidence on eligible devices and accessories."],
    [Truck, "Free CBD Delivery", "Convenient delivery to Harare's central business district."],
  ] as const;
  const matchesQuickFilter = (product: (typeof inventory)[number]) => {
    if (quickFilter === "all") return true;
    if (quickFilter === "new" || quickFilter === "preowned")
      return product.category !== "accessory" && product.condition === quickFilter;
    return product.category === quickFilter;
  };
  const phoneResults =
    quickFilter === "all"
      ? featuredPhones
      : inventory.filter((product) => product.category !== "accessory" && product.inStock && matchesQuickFilter(product));
  const accessoryResults =
    quickFilter === "all"
      ? featuredAccessories
      : inventory.filter((product) => product.category === "accessory" && product.inStock && matchesQuickFilter(product));
  const filterOptions: [QuickFilter, string][] = [
    ["all", "All"],
    ["new", "New Sealed"],
    ["preowned", "Certified Pre-Owned"],
    ["iphone", "iPhones"],
    ["samsung", "Samsung"],
    ["ipad", "iPads"],
    ["accessory", "Accessories"],
  ];
  const applyQuickFilter = (filter: QuickFilter) => {
    setQuickFilter(filter);
    window.requestAnimationFrame(() =>
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  };
  return (
    <main className="mx-auto max-w-6xl px-4">
      <section className="flex flex-col items-center pt-14 text-center sm:pt-20">
        <div className="dynamic-island max-w-full flex-wrap justify-center px-3 text-center">
          <span className="pulse-dot" />
          <span>Certified by Johnny Tech</span>
          <span className="text-white/25">·</span>
          <span>{inventory.filter((p) => p.inStock).length} products in stock</span>
          <span className="text-white/25">·</span>
          <span>Trade-ins open</span>
        </div>
        <h1 className="mt-8 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
          {settings.tagline}
        </h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          Sealed or certified. Every battery tested. Every price transparent.
        </p>
        <div className="mt-8 flex gap-3">
          <Link to="/shop" className="btn-apple">
            Browse Products
          </Link>
          <Link to="/trade-in" className="btn-ghost">
            Trade-In Swap
          </Link>
        </div>
        {hero && (
          <div className="mt-14 flex items-end gap-6">
            {featuredPhones.slice(1, 2).map((p) => (
              <div key={p.id} className="hidden translate-y-6 sm:block">
                <PhoneMockup
                  hex={p.colorHex ?? "#252a32"}
                  model={p.model}
                  colorName={p.colorName}
                />
              </div>
            ))}
            <PhoneMockup
              hex={hero.colorHex ?? "#252a32"}
              model={hero.model}
              colorName={hero.colorName}
              size="lg"
            />
            {featuredPhones.slice(2, 3).map((p) => (
              <div key={p.id} className="hidden translate-y-6 sm:block">
                <PhoneMockup
                  hex={p.colorHex ?? "#252a32"}
                  model={p.model}
                  colorName={p.colorName}
                />
              </div>
            ))}
          </div>
        )}
      </section>

      <nav
        aria-label="Quick product filters"
        className="-mx-4 mt-10 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
      >
        {filterOptions.map(([filter, label]) => (
          <button
            key={filter}
            type="button"
            onClick={() => applyQuickFilter(filter)}
            aria-pressed={quickFilter === filter}
            className={`pill shrink-0 ${quickFilter === filter ? "pill-active" : ""}`}
          >
            {label}
          </button>
        ))}
      </nav>

      <div id="catalog" className="scroll-mt-24">
      <section className="mt-16">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Phones</p>
            <h2 className="text-3xl font-semibold tracking-tight">Featured Phones.</h2>
          </div>
          <Link to="/shop" className="text-sm text-primary hover:underline">
            See all →
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {phoneResults.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
        {phoneResults.length === 0 && (
          <p className="bento-card py-10 text-center text-muted-foreground">No phones match this filter.</p>
        )}
      </section>

      <section className="mt-16">
        <div className="mb-6">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Accessories</p>
          <h2 className="text-3xl font-semibold tracking-tight">Essential Accessories.</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {accessoryResults.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
        {accessoryResults.length === 0 && (
          <p className="bento-card py-10 text-center text-muted-foreground">No accessories match this filter.</p>
        )}
      </section>
      </div>

      <section className="mt-24">
        <h2 className="mb-6 text-3xl font-semibold tracking-tight">Why Johnny Tech.</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {trust.map(([Icon, t, d]) => (
            <div key={t} className="bento-card p-6 sm:p-7">
              <Icon className="h-8 w-8 text-primary" />
              <h3 className="mt-5 text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
        <div className="bento-card mt-5 grid gap-5 p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-7">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <MapPin className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Visit & delivery</p>
              <h3 className="mt-1 text-lg font-semibold">Shop C23 Eastgate Market</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Cnr Robert Mugabe &amp; Wynne St, Harare
              </p>
              <p className="mt-2 text-sm font-medium text-success">Free CBD Delivery</p>
            </div>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Shop+C23+Eastgate+Market+Harare"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost justify-center whitespace-nowrap"
          >
            Get Directions
          </a>
        </div>
      </section>
    </main>
  );
}
