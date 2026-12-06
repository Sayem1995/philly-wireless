import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { trpc } from "@/providers/trpc";
import Seo from "@/components/Seo";
import Reveal from "@/components/Reveal";
import AddToCartButton from "@/components/AddToCartButton";
import ProductGridSkeleton from "@/components/ProductGridSkeleton";
import ProductToolbar from "@/components/ProductToolbar";
import { Smartphone, Tablet, BadgeCheck } from "lucide-react";
import { STORE } from "@contracts/constants";
import { productImageUrl } from "@/lib/productImages";
import { filterProducts, sortProducts, type ProductSort } from "@/lib/productCatalog";

const money = (c: number) => "$" + (c / 100).toFixed(c % 100 ? 2 : 0);

export default function Devices() {
  const [tab, setTab] = useState<"device_new" | "device_refurb">("device_new");
  const { data, isLoading, isError, refetch } = trpc.shop.products.useQuery({ kind: tab });
  const [sub, setSub] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<ProductSort>("featured");

  // Categories come from the products themselves, so a new category typed into
  // the admin form (Samsung, Pixel, MacBook…) immediately becomes its own tab.
  // A hardcoded list meant anything else was reachable only via "All".
  const subs = useMemo(
    () => ["All", ...new Set((data ?? []).map((p) => p.subcategory.trim()).filter(Boolean))],
    [data],
  );

  // Switching between New and Refurbished can leave a category with no matches
  // selected. Derived rather than synced, so the filter falls back to "All" in
  // the same render instead of showing an empty grid first.
  const activeSub = subs.includes(sub) ? sub : "All";
  const rows = useMemo(
    () =>
      sortProducts(
        filterProducts(
          (data ?? []).filter((p) => activeSub === "All" || p.subcategory === activeSub),
          query,
        ),
        sort,
      ),
    [activeSub, data, query, sort],
  );

  return (
    <>
      <Seo title="Buy Devices — New & Refurbished iPhones, iPads, Tablets" description="Brand new and certified refurbished iPhones, iPads and tablets for sale in Center City Philadelphia. Every refurbished device includes a 1-year warranty." />
      <section className="pt-36 pb-14 bg-gradient-to-b from-blush-light to-ivory text-center">
        <Reveal className="max-w-2xl mx-auto px-5">
          <p className="text-xs tracking-[0.35em] uppercase text-burgundy font-semibold mb-4">Devices We Sell</p>
          <h1 className="font-serif text-5xl text-ink">New & certified refurbished.</h1>
          <p className="mt-5 text-ink/55">Every refurbished device passes a 40-point inspection, gets a new battery, and ships with a 1-year store warranty.</p>
        </Reveal>
      </section>
      <section className="pb-24 max-w-6xl mx-auto px-5">
        <Reveal className="flex flex-wrap justify-center gap-2.5 mb-6">
          {([["device_new", "Brand New"], ["device_refurb", "Refurbished"]] as const).map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} aria-pressed={tab === k}
              className={`glass-btn px-7 py-3 rounded-full text-sm font-semibold hover:-translate-y-0.5 ${tab === k ? "text-ivory" : "glass-btn-secondary text-ink/70 hover:text-burgundy"}`}>
              {tab === k && (
                <motion.span
                  layoutId="devices-kind-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="glass-btn-primary absolute inset-0 rounded-full"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{l}</span>
            </button>
          ))}
        </Reveal>
        <Reveal className="flex flex-wrap justify-center gap-2 mb-8">
          {subs.map((s) => (
            <button key={s} onClick={() => setSub(s)} aria-pressed={activeSub === s}
              className={`glass-btn px-4 py-1.5 rounded-full text-[12.5px] ${activeSub === s ? "glass-btn-dark text-ivory" : "glass-btn-secondary text-ink/65 hover:text-ink"}`}>{s}</button>
          ))}
        </Reveal>
        <ProductToolbar
          query={query}
          onQuery={setQuery}
          sort={sort}
          onSort={setSort}
          resultCount={rows.length}
          label="devices"
          placeholder="Search devices…"
        />
        {isLoading ? (
          <ProductGridSkeleton count={6} className="sm:grid-cols-2 lg:grid-cols-3 gap-6" />
        ) : isError ? (
          <div role="alert" className="rounded-3xl border border-burgundy/20 bg-white px-6 py-14 text-center">
            <p className="font-serif text-2xl text-ink">We couldn’t load the devices.</p>
            <p className="mt-2 text-sm text-ink/55">Check your connection and try again.</p>
            <button onClick={() => void refetch()} className="glass-btn glass-btn-primary mt-5 rounded-full px-6 py-3 text-sm font-semibold text-ivory">
              Try again
            </button>
          </div>
        ) : rows.length === 0 ? (
          <div className="rounded-3xl border border-blush bg-white px-6 py-16 text-center">
            <p className="font-serif text-2xl text-ink">No devices match that search.</p>
            <p className="mt-2 text-sm text-ink/55">Try a different model or clear the filters.</p>
            <button
              onClick={() => { setQuery(""); setSub("All"); setSort("featured"); }}
              className="glass-btn glass-btn-secondary mt-5 rounded-full px-6 py-3 text-sm font-semibold text-burgundy"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rows.map((p, i) => {
              const imageUrl = productImageUrl(p);
              return (
              <Reveal key={p.id} delay={(i % 3) * 0.07}>
                <div className="editorial-card group rounded-3xl overflow-hidden hover:-translate-y-2 hover:shadow-xl hover:shadow-burgundy/10 transition-all duration-500">
                  <div className="aspect-[4/3] bg-gradient-to-br from-blush-light to-blush grid place-items-center relative overflow-hidden">
                    {/* Product image when the admin uploaded one; icon otherwise. */}
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={p.name}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : p.subcategory === "iPad" || p.subcategory === "Tablet" ? (
                      <Tablet size={72} strokeWidth={1} className="text-burgundy/40 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3" />
                    ) : (
                      <Smartphone size={72} strokeWidth={1} className="text-burgundy/40 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3" />
                    )}
                    <span className="pointer-events-none absolute inset-0 z-[1] -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    {p.badge && <span className="glass-btn glass-btn-primary absolute top-4 left-4 z-10 text-ivory text-[11px] font-semibold tracking-wide px-3.5 py-1.5 rounded-full">{p.badge}</span>}
                    {p.kind === "device_refurb" && (
                      <span className="glass-badge absolute top-4 right-4 z-10 text-burgundy text-[11px] font-semibold px-3 py-1.5 rounded-full flex items-center gap-1">
                        <BadgeCheck size={12} /> 1-yr warranty
                      </span>
                    )}
                  </div>
                  <div className="p-6">
                    <h2 className="font-serif text-xl text-ink">{p.name}</h2>
                    <p className="text-[13px] text-ink/50 mt-1.5 leading-relaxed">{p.description}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="font-serif text-2xl text-burgundy">{money(p.price)}</span>
                      <span className={`text-[12px] ${p.stock > 0 ? "text-emerald-700" : "text-burgundy"}`}>
                        {p.stock > 0 ? `${p.stock} in stock` : "Sold out"}
                      </span>
                    </div>
                    <AddToCartButton
                      product={{
                        id: p.id,
                        name: p.name,
                        price: p.price,
                        stock: p.stock,
                        imagePath: p.imagePath,
                        kind: p.kind,
                      }}
                      className="mt-5 w-full"
                    />
                    <a href={STORE.phoneHref} className="mt-2.5 block text-center text-[12.5px] text-ink/45 hover:text-burgundy transition-colors">
                      Questions? Call {STORE.phone}
                    </a>
                  </div>
                </div>
              </Reveal>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
