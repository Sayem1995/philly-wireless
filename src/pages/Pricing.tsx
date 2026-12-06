import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { trpc } from "@/providers/trpc";
import Seo from "@/components/Seo";
import Reveal from "@/components/Reveal";
import { Link } from "react-router";
import { STORE } from "@contracts/constants";
import ModelPriceLookup from "@/components/ModelPriceLookup";

/** Friendly names for known categories; unknown ones fall back to the raw key. */
const CATEGORY_LABELS: Record<string, string> = {
  smartphone: "Smartphones",
  ipad: "iPad",
  tablet: "Tablets",
  laptop: "Laptops",
  macbook: "MacBooks",
  console: "Consoles",
};

export default function Pricing() {
  const { data, isLoading } = trpc.shop.prices.useQuery();

  // Categories and brands are derived from the data, so anything added in the
  // admin panel shows up here with no code change. Known categories keep their
  // listed order; new ones are appended alphabetically.
  const cats = useMemo(() => {
    const present = [...new Set((data ?? []).map((r) => r.category))];
    const known = Object.keys(CATEGORY_LABELS).filter((k) => present.includes(k));
    const extra = present.filter((c) => !(c in CATEGORY_LABELS)).sort();
    return [...known, ...extra];
  }, [data]);

  const [cat, setCat] = useState<string | null>(null);
  const activeCat = cat && cats.includes(cat) ? cat : (cats[0] ?? "");

  const brands = useMemo(
    () => [...new Set((data ?? []).filter((r) => r.category === activeCat).map((r) => r.brand))],
    [data, activeCat],
  );

  const [brand, setBrand] = useState<string | null>(null);
  const activeBrand = brand && brands.includes(brand) ? brand : (brands[0] ?? "");

  const rows = useMemo(() => {
    if (!data) return [];
    return data.filter(
      (r) => r.category === activeCat && (brands.length <= 1 || r.brand === activeBrand),
    );
  }, [data, activeCat, activeBrand, brands.length]);

  const showBrands = brands.length > 1;
  const showDeviceColumn = brands.length > 1;

  return (
    <>
      <Seo title="Repair Pricing" description="Transparent repair pricing for iPhone, Samsung, Pixel, Motorola, OnePlus, iPad, tablets, laptops, MacBooks and consoles in Philadelphia." />
      <section className="pt-36 pb-14 bg-gradient-to-b from-blush-light to-ivory text-center">
        <Reveal className="max-w-2xl mx-auto px-5">
          <p className="text-xs tracking-[0.35em] uppercase text-burgundy font-semibold mb-4">Transparent Pricing</p>
          <h1 className="font-serif text-5xl text-ink">Know the price before you walk in.</h1>
          <p className="mt-5 text-ink/55">Prices reflect the current Philadelphia market. Free diagnostic always included; final quote confirmed in-store.</p>
        </Reveal>
      </section>
      <section className="pb-24 max-w-5xl mx-auto px-5">
        <Reveal className="flex flex-wrap justify-center gap-2.5 mb-8">
          {cats.map((c) => (
            <button key={c} onClick={() => { setCat(c); setBrand(null); }}
              className={`glass-btn px-6 py-2.5 rounded-full text-sm font-medium hover:-translate-y-0.5 ${activeCat === c ? "text-ivory" : "glass-btn-secondary text-ink/70 hover:text-burgundy"}`}>
              {activeCat === c && (
                <motion.span
                  layoutId="pricing-cat-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="glass-btn-primary absolute inset-0 rounded-full"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{CATEGORY_LABELS[c] ?? c.charAt(0).toUpperCase() + c.slice(1)}</span>
            </button>
          ))}
        </Reveal>
        {showBrands && (
          <Reveal className="flex flex-wrap justify-center gap-2.5 mb-10">
            {brands.map((b) => (
              <button key={b} onClick={() => setBrand(b)}
                className={`glass-btn px-5 py-2 rounded-full text-[13px] ${activeBrand === b ? "text-ivory" : "glass-btn-secondary text-ink/65 hover:text-ink"}`}>
                {activeBrand === b && (
                  <motion.span
                    layoutId="pricing-brand-pill"
                    transition={{ type: "spring", stiffness: 440, damping: 34 }}
                    className="glass-btn-dark absolute inset-0 rounded-full"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{b}</span>
              </button>
            ))}
          </Reveal>
        )}
        <Reveal className="mb-8">
          <ModelPriceLookup />
        </Reveal>
        <Reveal className="editorial-card rounded-3xl overflow-hidden">
          {isLoading ? (
            <p className="p-14 text-center text-ink/40">Loading pricing…</p>
          ) : (
            <table className="w-full text-left">
              <thead>
                <tr className="bg-blush-light text-[12px] tracking-[0.15em] uppercase text-ink/50">
                  <th className="px-7 py-4 font-medium">Repair</th>
                  {showDeviceColumn && <th className="px-7 py-4 font-medium">Device</th>}
                  <th className="px-7 py-4 font-medium text-right">Price</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-t border-blush/60 hover:bg-blush-light/60 transition-colors">
                    <td className="px-7 py-4 text-[15px] font-medium">{r.service}</td>
                    {showDeviceColumn && <td className="px-7 py-4 text-sm text-ink/55">{r.brand}</td>}
                    <td className={`px-7 py-4 text-right text-[15px] font-semibold ${r.priceLabel.startsWith("Call") ? "text-ink/45 italic font-normal" : "text-burgundy"}`}>
                      {r.priceLabel}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Reveal>
        <Reveal className="mt-10 bg-blush rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-2xl text-ink">Not sure what's wrong?</h3>
            <p className="text-sm text-ink/60 mt-1">Bring it in — diagnostics are always free, with no obligation.</p>
          </div>
          <div className="flex gap-3">
            <Link to="/book" className="glass-btn glass-btn-primary text-ivory font-semibold px-7 py-3.5 rounded-full">Book Now</Link>
            <a href={STORE.phoneHref} className="glass-btn glass-btn-secondary text-burgundy font-semibold px-7 py-3.5 rounded-full">Call Us</a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
