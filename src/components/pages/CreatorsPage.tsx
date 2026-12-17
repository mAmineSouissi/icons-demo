import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { ArrowUpRight, Search, X, Lock } from "lucide-react";
import { Sparkle } from "@/components/ui/Sparkle";
import { BenefitCards, Marquee, QuoteCard, SectionHead, SideCta, StatStickers, StepCards } from "@/components/shared/PageBlocks";
import type { BackendUser } from "@api/types";

gsap.registerPlugin(ScrollTrigger, useGSAP);


/* ─── Data ──────────────────────────────────────────────────────── */

type Creator = {
  name: string;
  slug: string;
  niche: string;
  followers: string;
  engagement: string;
  platform: string;
  img: string;
  tier: "micro" | "mid" | "macro";
  category: string;
  available: boolean;
};

const featuredCreators: Creator[] = [
  {
    name: "Maya R.",
    slug: "mayareads",
    niche: "Books & culture",
    followers: "412K",
    engagement: "6.8%",
    platform: "Instagram",
    tier: "mid",
    category: "Lifestyle",
    available: true,
    img: "/assets/talents/maya.webp",
  },
  {
    name: "Kai L.",
    slug: "kaiwalks",
    niche: "Travel & food",
    followers: "1.2M",
    engagement: "4.2%",
    platform: "YouTube",
    tier: "macro",
    category: "Travel",
    available: false,
    img: "/assets/talents/kai.webp",
  },
  {
    name: "Priya N.",
    slug: "priyaedits",
    niche: "Beauty & wellness",
    followers: "289K",
    engagement: "8.1%",
    platform: "Instagram",
    tier: "mid",
    category: "Beauty",
    available: true,
    img: "/assets/talents/priya.webp",
  },
  {
    name: "Theo W.",
    slug: "theofitness",
    niche: "Fitness coaching",
    followers: "640K",
    engagement: "5.3%",
    platform: "TikTok",
    tier: "macro",
    category: "Fitness",
    available: true,
    img: "/assets/talents/theo.webp",
  },
  {
    name: "Nia O.",
    slug: "niamakes",
    niche: "Craft & DIY",
    followers: "186K",
    engagement: "9.4%",
    platform: "YouTube",
    tier: "mid",
    category: "Lifestyle",
    available: true,
    img: "/assets/talents/nia.webp",
  },
  {
    name: "Diego A.",
    slug: "diegoarchive",
    niche: "Streetwear & design",
    followers: "523K",
    engagement: "7.1%",
    platform: "Instagram",
    tier: "macro",
    category: "Fashion",
    available: false,
    img: "/assets/talents/diego.webp",
  },
  {
    name: "Sasha M.",
    slug: "sashabrews",
    niche: "Coffee & rituals",
    followers: "94K",
    engagement: "11.2%",
    platform: "TikTok",
    tier: "micro",
    category: "Food",
    available: true,
    img: "/assets/talents/sasha.webp",
  },
  {
    name: "Linh P.",
    slug: "linhcooks",
    niche: "Recipes & home",
    followers: "1.8M",
    engagement: "5.7%",
    platform: "YouTube",
    tier: "macro",
    category: "Food",
    available: true,
    img: "/assets/talents/linh.webp",
  },
  {
    name: "Zoe K.",
    slug: "zoekitchen",
    niche: "Home cooking",
    followers: "342K",
    engagement: "7.2%",
    platform: "YouTube",
    tier: "mid",
    category: "Food",
    available: true,
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&h=800&fit=crop&crop=face&q=80",
  },
  {
    name: "Max V.",
    slug: "maxventures",
    niche: "Tech reviews",
    followers: "1.4M",
    engagement: "3.8%",
    platform: "YouTube",
    tier: "macro",
    category: "Tech",
    available: false,
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=800&fit=crop&crop=face&q=80",
  },
  {
    name: "Asha D.",
    slug: "ashadances",
    niche: "Dance & movement",
    followers: "2.1M",
    engagement: "6.4%",
    platform: "TikTok",
    tier: "macro",
    category: "Fitness",
    available: true,
    img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&h=800&fit=crop&crop=face&q=80",
  },
  {
    name: "Finn R.",
    slug: "finnrides",
    niche: "Outdoor & adventure",
    followers: "78K",
    engagement: "12.3%",
    platform: "Instagram",
    tier: "micro",
    category: "Travel",
    available: true,
    img: "https://images.unsplash.com/photo-1545167622-3a6ac756afa4?w=600&h=800&fit=crop&crop=face&q=80",
  },
  {
    name: "Jade L.",
    slug: "jadelivs",
    niche: "Sustainable living",
    followers: "221K",
    engagement: "8.8%",
    platform: "Instagram",
    tier: "mid",
    category: "Lifestyle",
    available: true,
    img: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=600&h=800&fit=crop&crop=face&q=80",
  },
  {
    name: "Omar S.",
    slug: "omarstyle",
    niche: "Menswear & styling",
    followers: "503K",
    engagement: "5.9%",
    platform: "Instagram",
    tier: "macro",
    category: "Fashion",
    available: false,
    img: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=600&h=800&fit=crop&crop=face&q=80",
  },
  {
    name: "Cleo M.",
    slug: "cleomindful",
    niche: "Wellness & mindset",
    followers: "167K",
    engagement: "9.7%",
    platform: "TikTok",
    tier: "mid",
    category: "Wellness",
    available: true,
    img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&h=800&fit=crop&crop=face&q=80",
  },
  {
    name: "Bex T.",
    slug: "bextravels",
    niche: "Budget travel tips",
    followers: "88K",
    engagement: "10.4%",
    platform: "TikTok",
    tier: "micro",
    category: "Travel",
    available: true,
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&h=800&fit=crop&crop=face&q=80",
  },
];

const handles = featuredCreators.map((c) => `@${c.slug}`);

// ponytail: map a backend user → the card's Creator shape. category/tier aren't
// on the backend, so they're derived/defaulted — add a real category field later.
const PLATFORMS: Record<string, string> = {
  tiktok: "TikTok",
  instagram: "Instagram",
  youtube: "YouTube",
};
function toCreator(u: BackendUser): Creator {
  const followers = Number(u.metrics?.followers) || 0;
  const social = u.socials ? Object.keys(u.socials)[0] : undefined;
  return {
    name: u.displayName || u.handle || "Creator",
    slug: u.handle || u.id,
    niche: u.bio || "",
    followers:
      followers >= 1e6
        ? (followers / 1e6).toFixed(1) + "M"
        : followers >= 1e3
          ? Math.round(followers / 1e3) + "K"
          : followers
            ? String(followers)
            : "—",
    engagement: u.metrics?.engagementRate ? `${u.metrics.engagementRate}%` : "—",
    platform: (social && PLATFORMS[social]) || "Instagram",
    img: u.avatarUrl || "",
    tier: followers >= 1e6 ? "macro" : followers >= 1e5 ? "mid" : "micro",
    category: "Creator",
    available: (u.status ?? "active") === "active",
  };
}

const earnings = [
  {
    metric: "Avg. campaign payout",
    icons: "$2,400",
    others: "$680",
    delta: "3.5×",
  },
  {
    metric: "Time to first payment",
    icons: "48 hrs",
    others: "30–90d",
    delta: "Faster",
  },
  {
    metric: "Share of every deal you keep",
    icons: "Up to 90%",
    others: "65–80%",
    delta: "More",
  },
  {
    metric: "Avg. monthly opportunities",
    icons: "12+",
    others: "2–3",
    delta: "5×",
  },
];

/* ─── Benefit icon marks — custom SVGs, not generic Lucide ──────── */

// Clock face with hands — "48hr payment" concept
const PayMark = ({ color }: { color: string }) => (
  <svg
    viewBox="0 0 22 22"
    fill="none"
    width="22"
    height="22"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="12" r="8" stroke={color} strokeWidth="1.4" />
    <path d="M11 8v4.5l3 1.8" stroke={color} strokeWidth="1.5" />
    <path d="M8 3h6" stroke={color} strokeWidth="1.4" />
    <path d="M11 3v1.5" stroke={color} strokeWidth="1.4" />
  </svg>
);

// Radar rings + crosshair — "precision matching" concept
const MatchMark = ({ color }: { color: string }) => (
  <svg viewBox="0 0 22 22" fill="none" width="22" height="22">
    <circle
      cx="11"
      cy="11"
      r="9"
      stroke={color}
      strokeWidth="1.2"
      strokeDasharray="2.5 2"
    />
    <circle cx="11" cy="11" r="5.5" stroke={color} strokeWidth="1.4" />
    <circle cx="11" cy="11" r="2" fill={color} />
    <path
      d="M11 2v3M11 17v3M2 11h3M17 11h3"
      stroke={color}
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);

// Flowing brushstroke / signature — "your creative voice" concept
const CreativeMark = ({ color }: { color: string }) => (
  <svg viewBox="0 0 22 22" fill="none" width="22" height="22">
    <path
      d="M3 18 C5 10, 9 4, 19 3"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path d="M3 18 C3 15, 5 14, 6.5 15.5 C8 17, 6.5 20, 3 18Z" fill={color} />
    <path
      d="M9 13 C12 9, 15 6, 19 3"
      stroke={color}
      strokeWidth="1.1"
      strokeLinecap="round"
      opacity="0.45"
    />
  </svg>
);

// Three nodes in triangle with connectors — "network / community" concept
const CommunityMark = ({ color }: { color: string }) => (
  <svg viewBox="0 0 22 22" fill="none" width="22" height="22">
    <circle cx="11" cy="4" r="2.2" fill={color} />
    <circle cx="4" cy="17" r="2.2" fill={color} />
    <circle cx="18" cy="17" r="2.2" fill={color} />
    <path
      d="M11 6.2L4.8 14.8M11 6.2l6.2 8.6M6.2 17h9.6"
      stroke={color}
      strokeWidth="1.3"
      strokeLinecap="round"
    />
  </svg>
);

const PREVIEW_COUNT = 8;
const FREE_PREVIEW = 2; // first N cards shown unlocked, rest are anonymous/blurred
const CATEGORIES = ["All", "Lifestyle", "Travel", "Beauty", "Fitness", "Fashion", "Food", "Tech", "Wellness"];

const BENEFITS = [
  { Mark: PayMark, title: "Fair, fast pay", body: "No chasing invoices. Direct deposit within 48 hours of delivery.", tone: "accent" },
  { Mark: MatchMark, title: "Matched opportunities", body: "Stop cold-pitching. We surface deals that fit your niche.", tone: "cream" },
  { Mark: CreativeMark, title: "Creative control", body: "Your voice, your style. Brands brief the goal, you own the execution.", tone: "blue" },
  { Mark: CommunityMark, title: "A real community", body: "Workshops, peer groups and a team in your corner.", tone: "pink" },
];

/* ─── Roster card ────────────────────────────────────────────────── */

const CreatorCard = ({ c, locked }: { c: Creator; locked: boolean }) => {
  const body = (
    <>
      {c.img && (
        <img src={c.img} alt={locked ? "" : c.name} loading="lazy" className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${locked ? "blur-[12px] scale-110" : "group-hover:scale-105"}`} />
      )}
      <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(10,10,10,0.8) 0%, transparent 55%)" }} />
      <span className="absolute top-3 left-3 rounded-full bg-[#f5f1ea]/90 text-[#0a0a0a] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em]">{c.platform}</span>
      {!locked && (
        <span className="absolute top-3 right-3 rounded-full border-2 border-[#0a0a0a] bg-(--color-accent) text-[#0a0a0a] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.08em]">{c.followers}</span>
      )}
      {locked && (
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <span className="w-12 h-12 rounded-full border-2 border-[#0a0a0a] bg-(--color-accent) text-[#0a0a0a] flex items-center justify-center">
            <Lock className="w-4 h-4" strokeWidth={2.5} />
          </span>
          <span className="rounded-full bg-[#f5f1ea]/90 text-[#0a0a0a] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em]">{c.tier} creator</span>
        </span>
      )}
      <span className="absolute bottom-4 left-4 right-4 text-white">
        <span className="block font-mono text-[10px] uppercase tracking-[0.18em] opacity-80">{locked ? c.category : `${c.niche} · ${c.engagement} eng.`}</span>
        <span className="flex items-center gap-2 font-display text-[1.5rem] leading-tight">
          {locked ? `${c.name[0]}.` : c.name}
          {!locked && <span aria-label={c.available ? "Available" : "Booked"} className={`w-2 h-2 rounded-full ${c.available ? "bg-[#22c55e]" : "bg-white/40"}`} />}
        </span>
      </span>
    </>
  );
  const cls = "creator-card group relative block aspect-[3/4] rounded-[20px] border-2 border-(--color-fg) overflow-hidden bg-(--color-panel)";
  const style = { boxShadow: "5px 5px 0 0 var(--color-fg)" };
  return locked ? (
    <div className={cls} style={style}>{body}</div>
  ) : (
    <Link href={`/talents/${c.slug}`} className={`${cls} transition-transform duration-200 hover:-translate-y-1`} style={style}>{body}</Link>
  );
};

/* ─── Page ───────────────────────────────────────────────────────── */

export const CreatorsPage = () => {
  const ref = React.useRef<HTMLDivElement>(null);
  const gridRef = React.useRef<HTMLDivElement>(null);
  const searchRef = React.useRef<HTMLInputElement>(null);
  const [activeCategory, setActiveCategory] = React.useState("All");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [creators, setCreators] = React.useState<Creator[]>(featuredCreators);
  React.useEffect(() => {
    // Public directory source (email-stripped). Falls back to featuredCreators on failure.
    fetch("/api/talents")
      .then((r) => (r.ok ? r.json() : []))
      .then((us: BackendUser[]) => {
        const mapped = us.map(toCreator);
        if (mapped.length) setCreators(mapped);
      })
      .catch(() => {});
  }, []);

  const q = searchQuery.trim().toLowerCase();
  const filteredCreators = creators
    .filter((c) => {
      const matchCat = activeCategory === "All" || c.category === activeCategory;
      const matchQ =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.niche.toLowerCase().includes(q) ||
        c.platform.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.tier.toLowerCase().includes(q);
      return matchCat && matchQ;
    })
    .slice(0, q || activeCategory !== "All" ? undefined : PREVIEW_COUNT);

  // Animate cards in whenever the filter or search changes
  React.useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll<HTMLElement>(".creator-card");
    gsap.fromTo(cards, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, ease: "power2.out", stagger: 0.05, overwrite: "auto", clearProps: "transform,opacity" });
  }, [activeCategory, searchQuery]);

  useGSAP(
    () => {
      gsap.fromTo(".cr-word",
        { opacity: 0, y: 48, rotate: 3 },
        { opacity: 1, y: 0, rotate: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, delay: 0.1, clearProps: "transform,opacity" });
      gsap.fromTo(".cr-fade",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.08, delay: 0.45, clearProps: "transform,opacity" });
      gsap.utils.toArray<HTMLElement>(".cr-reveal").forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 36 }, {
          opacity: 1, y: 0, duration: 0.7, ease: "power3.out", clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
    },
    { scope: ref },
  );

  const lockedCount = Math.max(0, filteredCreators.length - FREE_PREVIEW);

  return (
    <div ref={ref} className="min-h-screen bg-(--color-bg) text-(--color-fg)">

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-(--color-border) bracket-frame">
        <Sparkle
          size={52}
          fill="var(--accent2)"
          className="absolute top-12 right-[8%] rotate-12 opacity-55 pointer-events-none z-10"
        />
        <Sparkle
          size={38}
          fill="var(--accent4)"
          className="absolute bottom-12 right-[15%] -rotate-6 opacity-50 pointer-events-none z-10"
        />
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] min-h-[580px]">
          {/* Left */}
          <div className="relative flex flex-col justify-center px-8 md:px-14 py-16 md:py-28 overflow-hidden gap-8">
            {/* Ambient blobs */}
            <div
              aria-hidden
              className="absolute top-0 left-0 w-96 h-96 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, #c8b8f8 0%, transparent 65%)",
                opacity: 0.55,
                transform: "translate(-35%, -35%)",
              }}
            />
            <div
              aria-hidden
              className="absolute bottom-0 right-16 w-72 h-72 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, #f8c8b8 0%, transparent 65%)",
                opacity: 0.6,
                transform: "translate(10%, 25%)",
              }}
            />

            <div className="relative z-10 flex flex-col gap-7">
              {/* NOW CASTING badge */}
              <div
                className="cr-fade inline-flex items-center gap-2.5 self-start px-4 py-2 rounded-full"
                style={{
                  background: "var(--color-accent)",
                  color: "rgba(0,0,0,0.85)",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-black/40 animate-pulse" />
                <span className="font-mono text-[11px] uppercase tracking-[0.3em] font-bold">
                  Now Casting
                </span>
              </div>

              {/* Title */}
              <h1
                className="font-display leading-[0.9]"
                style={{ fontSize: "clamp(3.75rem,9vw,8rem)" }}
                aria-label="Built For Talent."
              >
                {["Built", "For", "Talent."].map((w) => (
                  <span key={w} className="block">
                    <span
                      className="cr-word inline-block"
                      style={w === "For" ? { color: "oklch(0.7823 0.0488 220.2338)" } : undefined}
                    >
                      {w}
                    </span>
                  </span>
                ))}
              </h1>

              {/* Script subtitle */}
              <p className="cr-fade font-script text-xl md:text-2xl opacity-65">
                — real deals, fair pay, creative freedom
              </p>

              {/* Body */}
              <p className="cr-fade font-mono text-[13px] tracking-wide text-(--color-muted-fg) leading-relaxed max-w-md">
                Icons gives you real brand deals, fair pay, and creative freedom
                — so you can focus on making content that actually moves your
                audience.
              </p>

              {/* CTA buttons */}
              <div className="cr-fade flex flex-wrap items-center gap-4">
                <Link href="/talents/apply" className="btn-primary group">
                  Apply as talent
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link href="#how-it-works" className="btn-ghost group">
                  How it works
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>

              {/* Stat pills */}
              <div className="cr-fade grid grid-cols-3 gap-3 max-w-[28rem]">
                {[
                  { value: "10K+", label: "Talents", tone: "cream" },
                  { value: "48h", label: "Payouts", tone: "pink" },
                  { value: "90%", label: "Yours", tone: "accent" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="sticker flex flex-col items-center justify-center py-4 px-2 text-center"
                    data-tone={s.tone}
                  >
                    <span className="font-display italic text-2xl leading-none mb-1">
                      {s.value}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] opacity-60">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — a creator's payday, with roster faces floating over it */}
          <div className="relative hidden lg:block border-l border-(--color-border) overflow-hidden min-h-[640px]" style={{ background: "#0a0a0a" }}>
            <video
              autoPlay
              muted
              loop
              playsInline
              poster="/assets/talents/nia.webp"
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src="/assets/talents/hero-creator.mp4" type="video/mp4" />
            </video>
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{ background: "linear-gradient(to top, rgba(10,10,10,0.7) 0%, transparent 45%, transparent 75%, rgba(10,10,10,0.35) 100%)" }}
            />

            <span className="cr-fade absolute top-6 left-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.25em] backdrop-blur-md" style={{ background: "rgba(10,10,10,0.45)", color: "#f5f1ea" }}>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#3ddc84" }} />
              Payout sent · 48 hrs
            </span>

            <div
              className="cr-fade absolute top-24 right-6 w-56 rounded-2xl border-2 p-4 backdrop-blur-md"
              style={{ background: "rgba(245,241,234,0.82)", borderColor: "#0a0a0a", color: "#0a0a0a", boxShadow: "5px 5px 0 0 #0a0a0a" }}
            >
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] opacity-60 mb-2">Campaign payout</p>
              <p className="font-display italic text-4xl leading-none">$2,400</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] mt-1.5 opacity-60">Up to 90% yours</p>
            </div>

            <div
              className="cr-fade absolute bottom-8 left-6 flex items-center gap-3 rounded-full border-2 py-2 pl-2 pr-5 backdrop-blur-md"
              style={{ background: "rgba(245,241,234,0.82)", borderColor: "#0a0a0a", color: "#0a0a0a", boxShadow: "5px 5px 0 0 #0a0a0a" }}
            >
              <div className="flex -space-x-3">
                {["maya", "kai", "priya", "theo"].map((n) => (
                  <img key={n} src={`/assets/talents/${n}.webp`} alt="" className="w-10 h-10 rounded-full object-cover border-2" style={{ borderColor: "#f5f1ea" }} />
                ))}
              </div>
              <div>
                <p className="font-display text-base leading-none">10K+ talents</p>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] mt-1 opacity-60">getting paid on time</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee items={handles} accentEvery={3} label="Creators on Icons" />

      {/* ── Numbers ───────────────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-20 md:py-24">
        <div className="max-w-[80rem] mx-auto">
          <StatStickers
            reveal="cr-reveal"
            items={[
              { value: "$2,400", label: "Average campaign payout", sub: "vs $680 industry avg", tone: "pink" },
              { value: "48h", label: "Time to first payment", sub: "not 30 to 90 days", tone: "accent" },
              { value: "90%", label: "Of every deal, at top tier", sub: "free to join, always", tone: "cream" },
            ]}
          />
        </div>
      </section>

      {/* ── Roster ────────────────────────────────────────────────── */}
      <section id="roster" className="px-6 md:px-12 py-24 md:py-32 border-t border-(--color-border) bracket-frame scroll-mt-24">
        <div className="max-w-[80rem] mx-auto">
          <SectionHead
            reveal="cr-reveal"
            eyebrow="On the platform"
            title={<>A roster of voices, <span className="text-(--accent2)">not influencers.</span></>}
            side="Every talent is verified for audience quality, engagement and brand safety."
          />

          {/* Search + filters */}
          <div className="cr-reveal flex flex-col lg:flex-row lg:items-center gap-4 mb-10">
            <label className="relative flex items-center lg:w-[20rem] shrink-0">
              <Search className="absolute left-4 w-4 h-4 opacity-50 pointer-events-none" aria-hidden />
              <input
                ref={searchRef}
                type="search"
                className="w-full rounded-full border-2 border-(--color-fg) bg-(--color-panel) pl-11 pr-10 py-2.5 font-sans text-[0.95rem] outline-none focus:shadow-[3px_3px_0_0_var(--color-accent)] [&::-webkit-search-cancel-button]:hidden"
                placeholder="Search name, niche, platform…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search talent"
              />
              {searchQuery && (
                <button className="absolute right-3 p-1 rounded-full opacity-60 hover:opacity-100 cursor-pointer" onClick={() => { setSearchQuery(""); searchRef.current?.focus(); }} aria-label="Clear search">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </label>
            <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] pb-1" role="group" aria-label="Filter talent by category">
              {CATEGORIES.map((cat) => {
                const on = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    aria-pressed={on}
                    onClick={() => setActiveCategory(cat)}
                    className="shrink-0 rounded-full border-2 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors duration-150 cursor-pointer"
                    style={on ? { background: "var(--color-accent)", color: "#0a0a0a", borderColor: "var(--color-fg)" } : { borderColor: "var(--color-border)" }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCreators.length > 0 ? (
              filteredCreators.map((c, i) => <CreatorCard key={c.slug} c={c} locked={i >= FREE_PREVIEW} />)
            ) : (
              <div className="col-span-full rounded-[24px] border-2 border-dashed border-(--color-border) py-20 flex flex-col items-center gap-5 text-center px-6">
                <p className="font-display italic text-[clamp(1.75rem,3vw,2.5rem)] opacity-60">
                  {q ? `No results for "${searchQuery}".` : `No ${activeCategory.toLowerCase()} talent yet.`}
                </p>
                <button onClick={() => { setActiveCategory("All"); setSearchQuery(""); }} className="btn-primary">
                  Show all talent
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Unlock + count */}
          <div className="cr-reveal mt-12 rounded-[24px] border-2 border-(--color-fg) bg-(--color-panel) p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6" style={{ boxShadow: "6px 6px 0 0 var(--color-fg)" }}>
            <div className="flex items-start gap-4">
              <span className="w-12 h-12 shrink-0 rounded-full border-2 border-(--color-fg) bg-(--color-accent) text-[#0a0a0a] flex items-center justify-center">
                <Lock className="w-5 h-5" strokeWidth={2.5} />
              </span>
              <div>
                <p className="font-display italic text-[clamp(1.4rem,2.2vw,1.9rem)] leading-tight">Brands: unlock the full roster.</p>
                <p className="font-sans text-[0.95rem] text-(--color-muted-fg) mt-1">
                  {lockedCount > 0 ? `${lockedCount} profiles here are locked. ` : ""}Plans include full profiles, engagement stats and direct booking.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/pricing" className="btn-primary">
                View plans <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link href="/talents/apply" className="btn-ghost">
                Join the roster <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.22em] text-(--color-muted-fg)" aria-live="polite">
            {q
              ? `${filteredCreators.length} result${filteredCreators.length !== 1 ? "s" : ""} for "${searchQuery}"`
              : activeCategory === "All"
                ? `Showing ${Math.min(PREVIEW_COUNT, filteredCreators.length)} of ${creators.length}+ talents`
                : `${filteredCreators.length} talent${filteredCreators.length !== 1 ? "s" : ""} in ${activeCategory}`}
          </p>
        </div>
      </section>

      {/* ── How it works ──────────────────────────────────────────── */}
      <section id="how-it-works" className="px-6 md:px-12 py-24 md:py-32 border-t border-(--color-border) bracket-frame">
        <div className="max-w-[80rem] mx-auto">
          <SectionHead reveal="cr-reveal" eyebrow="How it works" title={<>Three steps. <span className="text-(--accent2)">No agency.</span></>} side="Apply in minutes, get matched with brands that fit, get paid in 48 hours." />
          <StepCards
            reveal="cr-reveal"
            items={[
              { img: "/assets/talents/step-profile.webp", alt: "Creator setting up a profile on a laptop", title: "Build your profile", body: "Show your niche, audience and content style in under 10 minutes.", stat: "10 min", tone: "cream" },
              { img: "/assets/talents/step-matched.webp", alt: "Creator reviewing a brand match on a phone", title: "Get matched", body: "We surface brands that genuinely fit your values and your feed.", stat: "12+ briefs / mo", tone: "pink" },
              { img: "/assets/talents/step-paid.webp", alt: "Creator celebrating a payout notification", title: "Create & get paid", body: "Collaborate on your terms. Payouts within 48 hours of approval.", stat: "48h payout", tone: "accent" },
            ]}
          />
        </div>
      </section>

      {/* ── Icons vs the market ───────────────────────────────────── */}
      <section className="px-6 md:px-12 py-24 md:py-32 border-t border-(--color-border) bracket-frame">
        <div className="max-w-[80rem] mx-auto">
          <SectionHead reveal="cr-reveal" eyebrow="The numbers" title={<>Icons vs. <span className="text-(--accent2)">the market.</span></>} side="An honest side-by-side against typical influencer agencies and brand marketplaces." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {earnings.map((e) => (
              <div key={e.metric} className="cr-reveal rounded-[20px] border-2 border-(--color-fg) bg-(--color-panel) overflow-hidden flex flex-col" style={{ boxShadow: "5px 5px 0 0 var(--color-fg)" }}>
                <div className="p-6 flex-1">
                  <p className="font-sans text-[1rem] font-medium leading-snug min-h-[2.75em]">{e.metric}</p>
                  <p className="font-display italic text-[clamp(2.5rem,3.6vw,3.25rem)] leading-none mt-5">{e.icons}</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] mt-2 opacity-60">with Icons</p>
                </div>
                <div className="flex items-center justify-between gap-3 px-6 py-4 border-t-2 border-(--color-fg) bg-(--color-accent) text-[#0a0a0a]">
                  <span className="font-mono text-[11px] tracking-[0.1em]">Typical: <s>{e.others}</s></span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] font-bold">{e.delta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Icons ─────────────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-24 md:py-32 border-t border-(--color-border) bracket-frame">
        <div className="max-w-[80rem] mx-auto">
          <SectionHead reveal="cr-reveal" eyebrow="Why Icons" title={<>Built around how <span className="text-(--accent2)">you work.</span></>} side="Four things we got right that most talent platforms get wrong." />
          <BenefitCards reveal="cr-reveal" items={BENEFITS} />
        </div>
      </section>

      {/* ── Talent story ──────────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-24 md:py-32 border-t border-(--color-border)">
        <div className="max-w-[72rem] mx-auto">
          <QuoteCard
            reveal="cr-reveal"
            img="/assets/talents/maya.webp"
            alt="Maya R."
            quote="The first platform that paid me on time, every time, and let me say no to a brand that didn't fit. That alone changed everything."
            name="Maya R."
            role="@mayareads · 412K followers · Books & culture"
          />
        </div>
      </section>

      <SideCta
        reveal="cr-reveal"
        eyebrow="now casting"
        title={<>Apply in 5 minutes.<br />Get paid in 48.</>}
        line="We review every application within 48 hours. Always free for creators."
        href="/talents/apply"
        cta="Apply as talent"
        img="/assets/talents/step-paid.webp"
        bg="var(--accent2)"
        fg="#fff"
      />
    </div>
  );
};
