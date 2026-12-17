import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import { Sparkle } from "@/components/ui/Sparkle";
import { BenefitCards, Marquee, QuoteCard, SectionHead, SideCta, StatStickers, StepCards } from "@/components/shared/PageBlocks";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ─── Data ──────────────────────────────────────────────────────── */

const trustedBy = [
  "Glow",
  "TrailRunner",
  "NestHome",
  "ARCO",
  "Lumen",
  "Vellum",
  "Halcyon",
  "Kindling",
  "North/South",
  "Origins",
  "Folio",
  "Maven",
];

const results = [
  {
    brand: "GlowBeauty",
    category: "Beauty & Lifestyle",
    metric: "3.2M",
    metricLabel: "Impressions",
    sub: "42% lower CPM vs. paid ads",
    img: "/assets/brands/case-glowbeauty.webp",
    alt: "Beauty creator filming a skincare routine at her vanity",
  },
  {
    brand: "TrailRunner",
    category: "Sports & Fitness",
    metric: "18K",
    metricLabel: "New sign-ups",
    sub: "From a 30-creator campaign",
    img: "/assets/brands/case-trailrunner.webp",
    alt: "Runner filming himself on a mountain trail at sunrise",
  },
  {
    brand: "NestHome",
    category: "Home & Living",
    metric: "4×",
    metricLabel: "ROAS",
    sub: "Creator-first product launch",
    img: "/assets/brands/case-nesthome.webp",
    alt: "Creator styling a sunlit living room on camera",
  },
];

const process = [
  {
    num: "01",
    title: "Brief us.",
    img: "/assets/brands/step-brief.webp",
    alt: "Campaign brief open on a laptop beside product samples",
    badge: "Campaign brief",
    body: "A 10-minute form. Your goal, budget, target demo, and formats — we handle everything else.",
    stat: "10 min",
    statLabel: "to submit",
    tone: "accent",
  },
  {
    num: "02",
    title: "We match.",
    img: "/assets/brands/step-match.webp",
    alt: "Creator portraits pinned to a campaign moodboard",
    badge: "Creator matching",
    body: "Our team hand-picks creators from 10K+ vetted profiles. Every recommendation is explained.",
    stat: "48 hrs",
    statLabel: "to first match",
    tone: "pink",
  },
  {
    num: "03",
    title: "Content ships.",
    img: "/assets/brands/step-live.webp",
    alt: "A creator's post going live on a phone",
    badge: "Live & tracked",
    body: "Creators go live. Real-time analytics, UTM tracking, and direct attribution from day one.",
    stat: "4 days",
    statLabel: "avg. live time",
    tone: "blue",
  },
];

const previewCreators = [
  { name: "Maya R.",  slug: "mayareads",    niche: "Books & culture",    followers: "412K", engagement: "6.8%", platform: "Instagram", available: true,  img: "/assets/talents/maya.webp" },
  { name: "Kai L.",   slug: "kaiwalks",     niche: "Travel & food",      followers: "1.2M", engagement: "4.2%", platform: "YouTube",   available: false, img: "/assets/talents/kai.webp" },
  { name: "Priya N.", slug: "priyaedits",   niche: "Beauty & wellness",  followers: "289K", engagement: "8.1%", platform: "Instagram", available: true,  img: "/assets/talents/priya.webp" },
  { name: "Theo W.",  slug: "theofitness",  niche: "Fitness coaching",   followers: "640K", engagement: "5.3%", platform: "TikTok",    available: true,  img: "/assets/talents/theo.webp" },
  { name: "Diego A.", slug: "diegoarchive", niche: "Streetwear & design",followers: "523K", engagement: "7.1%", platform: "Instagram", available: false, img: "/assets/talents/diego.webp" },
  { name: "Linh P.",  slug: "linhcooks",    niche: "Recipes & home",     followers: "1.8M", engagement: "5.7%", platform: "YouTube",   available: true,  img: "/assets/talents/linh.webp" },
];


/* ─── Custom SVG marks ───────────────────────────────────────────── */

// Document with brief lines + checkmark — "Brief your campaign"
const BriefMark = ({ color }: { color: string }) => (
  <svg viewBox="0 0 22 22" fill="none" width="22" height="22">
    <path
      d="M5 2h9l4 4v14H5V2Z"
      stroke={color}
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path d="M14 2v4h4" stroke={color} strokeWidth="1.3" />
    <path
      d="M8 10h6M8 13h4"
      stroke={color}
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M9 16.5l1.5 1.5 3-3"
      stroke={color}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Hub + spokes scatter — "We match your brand to creators"
const NetworkMark = ({ color }: { color: string }) => (
  <svg viewBox="0 0 22 22" fill="none" width="22" height="22">
    <circle cx="11" cy="11" r="2.5" fill={color} />
    <circle cx="4" cy="5" r="1.7" fill={color} opacity="0.6" />
    <circle cx="18" cy="4" r="1.7" fill={color} opacity="0.6" />
    <circle cx="3" cy="17" r="1.7" fill={color} opacity="0.6" />
    <circle cx="19" cy="17" r="1.7" fill={color} opacity="0.6" />
    <path
      d="M5.5 6.5L9 9.5M12.8 9.2l4.2-4M5 15.5l4.2-3.2M13 12.5l4.5 3.5"
      stroke={color}
      strokeWidth="1"
      strokeLinecap="round"
      opacity="0.45"
    />
  </svg>
);

// Curve arc + arrowhead + dot — "Content launches fast"
const LaunchMark = ({ color }: { color: string }) => (
  <svg viewBox="0 0 22 22" fill="none" width="22" height="22">
    <path
      d="M3 19 C5 11, 11 5, 19 3"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M15 3h4v4"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="8.5" cy="13.5" r="1.6" fill={color} />
  </svg>
);

// Ascending staircase bars — "Real attribution, real ROI"
const ROIMark = ({ color }: { color: string }) => (
  <svg viewBox="0 0 22 22" fill="none" width="22" height="22">
    <path
      d="M2.5 19.5h17"
      stroke={color}
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <rect
      x="4"
      y="13"
      width="3.5"
      height="6.5"
      rx="0.5"
      fill={color}
      opacity="0.35"
    />
    <rect
      x="9"
      y="9"
      width="3.5"
      height="10.5"
      rx="0.5"
      fill={color}
      opacity="0.65"
    />
    <rect x="14" y="4" width="3.5" height="15.5" rx="0.5" fill={color} />
  </svg>
);

const BENEFITS = [
  { Mark: BriefMark, title: "One brief, dozens of creators", body: "Write your goals once. We handle sourcing, brief distribution and content QA.", tone: "cream" },
  { Mark: NetworkMark, title: "10K+ vetted, brand-safe creators", body: "Every creator audited for engagement quality, audience demographics and brand safety.", tone: "accent" },
  { Mark: LaunchMark, title: "Brief to live in under a week", body: "Average delivery is 4 days. No lengthy agency contracts, no production delays.", tone: "pink" },
  { Mark: ROIMark, title: "Real attribution, not vanity", body: "UTM tracking, conversion pixels and quarterly reports. Every dollar traced to a creator.", tone: "blue" },
];

/* ─── Page ───────────────────────────────────────────────────────── */

export const BrandsPage = () => {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(".br-word",
        { opacity: 0, y: 48, rotate: 3 },
        { opacity: 1, y: 0, rotate: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, delay: 0.1, clearProps: "transform,opacity" });
      gsap.fromTo(".br-fade",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.08, delay: 0.45, clearProps: "transform,opacity" });
      gsap.utils.toArray<HTMLElement>(".br-reveal").forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 36 }, {
          opacity: 1, y: 0, duration: 0.7, ease: "power3.out", clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
      // Case photos drift inside their frames
      gsap.utils.toArray<HTMLElement>(".br-case img").forEach((img) => {
        gsap.fromTo(img, { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true } });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="min-h-screen bg-(--color-bg) text-(--color-fg)">

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-(--color-border) bracket-frame">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] min-h-[580px]">
          {/* Left */}
          <div className="relative flex flex-col justify-center px-8 md:px-14 py-16 md:py-28 overflow-hidden gap-8">
            {/* Sparkle accents */}
            <Sparkle
              size={52}
              fill="var(--color-accent)"
              className="absolute top-8 right-8 md:right-16 -rotate-12 pointer-events-none opacity-70"
            />
            <Sparkle
              size={36}
              fill="var(--accent3)"
              className="absolute bottom-10 left-6 rotate-6 pointer-events-none opacity-50"
            />

            <div className="relative z-10 flex flex-col gap-7">
              {/* Badge */}
              <div
                className="br-fade inline-flex items-center gap-2.5 self-start px-4 py-2 rounded-full"
                style={{
                  background: "var(--color-accent)",
                  color: "rgba(0,0,0,0.85)",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-black/40 animate-pulse" />
                <span className="font-mono text-[11px] uppercase tracking-[0.3em] font-bold">
                  Open for Briefs
                </span>
              </div>

              {/* Title */}
              <h1
                className="font-display italic leading-[0.9]"
                style={{ fontSize: "clamp(3.75rem,9vw,8rem)" }}
                aria-label="Turn creators into revenue."
              >
                {["Turn creators", "into", "revenue."].map((text) => (
                  <span key={text} className="block">
                    <span
                      className="br-word inline-block"
                      style={text === "revenue." ? { color: "oklch(0.7823 0.0488 220.2338)" } : undefined}
                    >
                      {text}
                    </span>
                  </span>
                ))}
              </h1>

              {/* Script subtitle */}
              <p className="br-fade font-script text-xl md:text-2xl opacity-65">
                — real creators, real attribution, zero agency
              </p>

              {/* Body */}
              <p className="br-fade font-mono text-[13px] tracking-wide text-(--color-muted-fg) leading-relaxed max-w-md">
                Stop guessing which creators will perform. Icons matches your
                brand with vetted creators whose audiences actually convert —
                and tracks every dollar.
              </p>

              {/* CTAs */}
              <div className="br-fade flex flex-wrap items-center gap-4">
                <Link href="/brief-builder" className="btn-primary group">
                  Start a campaign
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link href="/pricing" className="btn-ghost group">
                  See pricing
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>

              {/* Stat pills */}
              <div className="br-fade flex flex-wrap gap-3 max-w-[28rem] [&>*]:flex-[1_1_80px] [&>*]:min-w-[80px]">
                {[
                  { value: "500+", label: "Campaigns", tone: "cream"  },
                  { value: "10M+", label: "Reach",     tone: "pink"   },
                  { value: "2×",   label: "Avg. ROAS", tone: "accent" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="sticker flex flex-col items-center justify-center py-4 px-2 text-center"
                    data-tone={s.tone}
                  >
                    <span className="font-display italic text-2xl leading-none mb-1">{s.value}</span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] opacity-60">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — a campaign being shot, with live results floating over it */}
          <div className="relative hidden lg:block border-l border-(--color-border) overflow-hidden min-h-[640px]" style={{ background: "#0a0a0a" }}>
            <video
              autoPlay
              muted
              loop
              playsInline
              poster="/assets/brands/case-glowbeauty.webp"
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src="/assets/brands/hero-campaign.mp4" type="video/mp4" />
            </video>
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{ background: "linear-gradient(to top, rgba(10,10,10,0.7) 0%, transparent 45%, transparent 75%, rgba(10,10,10,0.35) 100%)" }}
            />

            <span className="br-fade absolute top-6 left-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.25em] backdrop-blur-md" style={{ background: "rgba(10,10,10,0.45)", color: "#f5f1ea" }}>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#ff3d3d" }} />
              On set · GlowBeauty
            </span>

            {[
              { pos: "top-24 right-6", value: "3.2M", label: "Impressions", brand: "GlowBeauty", status: "Live ●" },
              { pos: "bottom-8 left-6", value: "18K", label: "New sign-ups", brand: "TrailRunner", status: "Delivered ✓" },
            ].map((c) => (
              <div
                key={c.brand}
                className={`br-fade absolute ${c.pos} w-52 rounded-2xl border-2 p-4 backdrop-blur-md`}
                style={{ background: "rgba(245,241,234,0.82)", borderColor: "#0a0a0a", color: "#0a0a0a", boxShadow: "5px 5px 0 0 #0a0a0a" }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-display text-base leading-none">{c.brand}</span>
                  <span className="font-mono text-[9px] tracking-[0.15em] px-2 py-0.5 rounded-full" style={{ background: "var(--color-accent)" }}>{c.status}</span>
                </div>
                <p className="font-display italic text-4xl leading-none">{c.value}</p>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] mt-1.5 opacity-60">{c.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Marquee items={trustedBy} label="Brands we've worked with" />

      {/* ── Numbers ───────────────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-20 md:py-24">
        <div className="max-w-[80rem] mx-auto">
          <StatStickers
            reveal="br-reveal"
            items={[
              { value: "500+", label: "Campaigns run", sub: "across 40+ verticals", tone: "accent" },
              { value: "10M+", label: "Total creator reach", sub: "combined audience", tone: "cream" },
              { value: "2×", label: "Avg. ROAS delivered", sub: "vs. paid ads benchmark", tone: "pink" },
            ]}
          />
        </div>
      </section>

      {/* ── How it works ──────────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-24 md:py-32 border-t border-(--color-border) bracket-frame">
        <div className="max-w-[80rem] mx-auto">
          <SectionHead reveal="br-reveal" eyebrow="How it works" title={<>Brief to live in <span className="text-(--color-accent)">a week.</span></>} side="From your first conversation to published content, typically under a week." />
          <StepCards
            reveal="br-reveal"
            items={process.map((p) => ({ img: p.img, alt: p.alt, title: p.title, body: p.body, stat: `${p.stat} ${p.statLabel}`, tone: p.tone }))}
          />
        </div>
      </section>

      {/* ── Results: photo cards ──────────────────────────────────── */}
      <section className="px-6 md:px-12 py-24 md:py-32 border-t border-(--color-border) bracket-frame">
        <div className="max-w-[80rem] mx-auto">
          <SectionHead reveal="br-reveal" eyebrow="Results" title="Results that speak." side="No projections, no cherry-picked outliers. Three honest campaign breakdowns." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {results.map((r) => (
              <article key={r.brand} className="br-reveal br-case relative isolate min-h-[460px] rounded-[24px] border-2 border-(--color-fg) overflow-hidden flex flex-col justify-end p-7 text-[#f5f1ea]" style={{ boxShadow: "6px 6px 0 0 var(--color-fg)" }}>
                <img src={r.img} alt={r.alt} loading="lazy" className="absolute inset-0 -z-10 w-full h-full object-cover" />
                <div aria-hidden className="absolute inset-0 -z-10" style={{ background: "linear-gradient(to top, rgba(10,10,10,0.88) 0%, rgba(10,10,10,0.4) 45%, transparent 70%)" }} />
                <span className="absolute top-5 left-5 rounded-full border-2 border-[#0a0a0a] bg-[#f5f1ea] text-[#0a0a0a] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em]">{r.category}</span>
                <p className="font-display italic text-[clamp(3.25rem,5vw,4.5rem)] leading-none text-(--color-accent)">{r.metric}</p>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] mt-2 opacity-85">{r.metricLabel}</p>
                <div className="mt-5 pt-4 border-t border-white/25 flex items-end justify-between gap-4">
                  <span className="font-display text-[1.6rem] leading-none">{r.brand}</span>
                  <span className="font-sans text-[0.9rem] opacity-80 text-right max-w-[18ch]">{r.sub}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Roster preview ────────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-24 md:py-32 border-t border-(--color-border) bracket-frame">
        <div className="max-w-[80rem] mx-auto">
          <SectionHead
            reveal="br-reveal"
            eyebrow="The talent"
            title={<>10K+ creators, <span className="text-(--color-accent)">ready to brief.</span></>}
            side="Beauty, fitness, food, travel, design. 40+ verticals, all audited for audience quality."
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-5">
            {previewCreators.map((c, i) => {
              const locked = i >= 2;
              const body = (
                <>
                  <img src={c.img} alt={locked ? "" : c.name} loading="lazy" className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${locked ? "blur-[10px] scale-110" : "group-hover:scale-105"}`} />
                  <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(10,10,10,0.75) 0%, transparent 50%)" }} />
                  <span className="absolute top-3 right-3 rounded-full bg-[#f5f1ea]/90 text-[#0a0a0a] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em]">{c.platform}</span>
                  {locked && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="w-11 h-11 rounded-full border-2 border-[#0a0a0a] bg-(--color-accent) text-[#0a0a0a] flex items-center justify-center">
                        <Lock className="w-4 h-4" strokeWidth={2.5} />
                      </span>
                    </span>
                  )}
                  <span className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.18em] opacity-80">{locked ? c.niche.split(" ")[0] : `${c.followers} · ${c.engagement}`}</span>
                    <span className="block font-display text-[1.3rem] leading-tight">{locked ? `${c.name[0]}.` : c.name}</span>
                  </span>
                </>
              );
              const cls = `br-reveal group relative block aspect-[3/4] rounded-[18px] border-2 border-(--color-fg) overflow-hidden ${i % 2 ? "rotate-[1.2deg]" : "-rotate-[1.2deg]"}`;
              return locked ? (
                <div key={c.slug} className={cls} style={{ boxShadow: "4px 4px 0 0 var(--color-fg)" }}>{body}</div>
              ) : (
                <Link key={c.slug} href={`/talents/${c.slug}`} className={cls} style={{ boxShadow: "4px 4px 0 0 var(--color-fg)" }}>{body}</Link>
              );
            })}
          </div>
          <div className="br-reveal mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <p className="font-sans text-[1rem] text-(--color-muted-fg) max-w-[48ch]">
              Full profiles, audience data and contact details unlock with any plan.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/talents" className="btn-ghost group">
                Browse roster
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link href="/pricing" className="btn-primary group">
                View plans
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Icons ─────────────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-24 md:py-32 border-t border-(--color-border) bracket-frame">
        <div className="max-w-[80rem] mx-auto">
          <SectionHead reveal="br-reveal" eyebrow="Why Icons" title={<>Built around how <span className="text-(--color-accent)">brands work.</span></>} side="Four things we get right that most talent platforms get wrong." />
          <BenefitCards reveal="br-reveal" items={BENEFITS} />
        </div>
      </section>

      {/* ── Testimonial ───────────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-24 md:py-32 border-t border-(--color-border)">
        <div className="max-w-[72rem] mx-auto">
          <QuoteCard
            reveal="br-reveal"
            img="/assets/brands/portrait-jamie.webp"
            alt="Jamie Chen"
            quote="We tried every influencer platform. Icons was the first where a campaign manager actually pushed back on our brief to make it better."
            name="Jamie Chen"
            role="Head of Growth · GlowBeauty"
          />
        </div>
      </section>

      <SideCta
        reveal="br-reveal"
        eyebrow="open for briefs"
        title={<>Brief us in<br />10 minutes.</>}
        line="Hand-picked creators in your inbox within 48 hours. No agency, no lock-in."
        href="/brief-builder"
        cta="Start a campaign"
        img="/assets/brands/step-live.webp"
        bg="var(--color-accent)"
        fg="#0a0a0a"
      />
    </div>
  );
};
