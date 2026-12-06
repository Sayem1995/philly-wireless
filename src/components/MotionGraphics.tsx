import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Watch,
  Wrench,
  Zap,
} from "lucide-react";
import { PROCESS } from "@/data/static";

const TICKER_ITEMS = [
  { icon: Smartphone, label: "iPhone 16 & Pro Screens" },
  { icon: Zap, label: "30-Minute Turnaround" },
  { icon: ShieldCheck, label: "Lifetime Screen Warranty" },
  { icon: Cpu, label: "Samsung Galaxy & Pixel" },
  { icon: Wrench, label: "Free 48-Point Diagnostic" },
  { icon: Watch, label: "MacBook, iPad & Consoles" },
  { icon: Sparkles, label: "OEM-Grade Replacement Parts" },
];

/**
 * Ambient radial glow and precision drafting grid behind the hero section.
 * Uses pure transform/opacity so background glass elements stay 60fps.
 */
export function HeroAmbientBackdrop() {
  const reduce = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-br from-ivory via-blush-light to-blush" />

      {/* Precision vector grid */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.045]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="atelier-grid" width="44" height="44" patternUnits="userSpaceOnUse">
            <path
              d="M 44 0 L 0 0 0 44"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
              className="text-burgundy"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#atelier-grid)" />
      </svg>

      {/* Breathing ambient light orbs */}
      <motion.div
        className="absolute -top-36 -right-32 h-[36rem] w-[36rem] rounded-full bg-burgundy/[0.06] blur-2xl"
        animate={reduce ? undefined : { scale: [1, 1.14, 1], opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-8 left-[6%] h-72 w-72 rounded-full bg-burgundy/10 blur-3xl"
        animate={reduce ? undefined : { y: [0, -28, 0], x: [0, 12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-white/60 blur-3xl"
        animate={reduce ? undefined : { scale: [0.95, 1.08, 0.95] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

/**
 * Continuous craft & capability ribbon below the hero.
 * Pauses on hover and collapses to a static wrapped bar when reduced motion is preferred.
 */
export function CraftTicker() {
  const reduce = useReducedMotion();
  const track = reduce ? TICKER_ITEMS : [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section
      aria-label="Shop highlights"
      className="craft-marquee relative overflow-hidden border-y border-burgundy/10 bg-white/75 py-4 backdrop-blur-md"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ivory to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ivory to-transparent" />

      <div className="craft-marquee-track items-center gap-3 px-4">
        {track.map((item, index) => (
          <span
            key={`${item.label}-${index}`}
            aria-hidden={!reduce && index >= TICKER_ITEMS.length}
            className="glass-badge inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-[12px] font-medium text-ink/75"
          >
            <item.icon size={14} className="text-burgundy" />
            {item.label}
          </span>
        ))}
      </div>
    </section>
  );
}

/**
 * Animated 5-step precision repair bench timeline.
 * Draws an SVG signal track on scroll and highlights each repair milestone.
 */
export function PrecisionBenchTimeline() {
  const reduce = useReducedMotion();

  return (
    <div className="relative">
      {/* Animated horizontal connector line on desktop */}
      <div
        className="pointer-events-none absolute left-[10%] right-[10%] top-[44px] hidden h-6 md:block"
        aria-hidden="true"
      >
        <svg viewBox="0 0 1000 24" preserveAspectRatio="none" className="h-full w-full">
          <line
            x1="0"
            y1="12"
            x2="1000"
            y2="12"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="6 6"
            className="text-burgundy/20"
          />
          <motion.line
            x1="0"
            y1="12"
            x2="1000"
            y2="12"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="text-burgundy/65"
            initial={{ pathLength: reduce ? 1 : 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: reduce ? 0 : 1.35, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
      </div>

      <div className="grid gap-5 md:grid-cols-5">
        {PROCESS.map((p, i) => (
          <motion.div
            key={p.n}
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: reduce ? 0 : 0.6,
              delay: reduce ? 0 : i * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={reduce ? undefined : { y: -6 }}
            className="editorial-card group relative rounded-3xl bg-ivory/95 p-7 transition-shadow duration-300 hover:shadow-xl hover:shadow-burgundy/10"
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="glass-badge inline-flex h-10 w-10 items-center justify-center rounded-full font-serif text-base font-semibold text-burgundy transition-colors duration-300 group-hover:bg-burgundy group-hover:text-ivory">
                {p.n}
              </span>
              <motion.span
                initial={reduce ? { scale: 1 } : { scale: 0.7, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: reduce ? 0 : 0.4, delay: reduce ? 0 : 0.25 + i * 0.1 }}
                className="text-burgundy/35 transition-colors duration-300 group-hover:text-burgundy"
              >
                <CheckCircle2 size={16} />
              </motion.span>
            </div>
            <h3 className="font-serif text-lg text-ink mb-2">{p.title}</h3>
            <p className="text-[13px] text-ink/55 leading-relaxed">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
