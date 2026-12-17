"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight, Check, Lock } from "lucide-react";
import { Sparkle } from "@/components/ui/Sparkle";
import { FaqCards } from "@/components/shared/FaqCards";
import { PickYourSide } from "@/components/shared/PickYourSide";

gsap.registerPlugin(ScrollTrigger);

/* ─── Data ───────────────────────────────────────────────────────── */

const BRAND_PLANS = [
  {
    name: "Starter",
    price: "$299",
    period: "/mo",
    badge: "Try it out",
    tone: "cream",
    highlight: false,
    trial: "14-day free trial",
    unlocks: "10 creator profiles",
    features: [
      "3 active campaigns",
      "Up to 10 creators per brief",
      "Basic analytics dashboard",
      "Email support",
      "48h brief-to-live",
    ],
    cta: "Start free trial",
    href: "/brief-builder",
  },
  {
    name: "Growth",
    price: "$799",
    period: "/mo",
    badge: "Most popular",
    tone: "accent",
    highlight: true,
    trial: "14-day free trial",
    unlocks: "30 creator profiles",
    features: [
      "10 active campaigns",
      "Up to 30 creators per brief",
      "Advanced analytics + exports",
      "Dedicated campaign manager",
      "Priority creator matching",
      "Custom brief templates",
    ],
    cta: "Get started",
    href: "/brief-builder",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    badge: "Agencies & large teams",
    tone: "blue",
    highlight: false,
    trial: "Tailored onboarding",
    unlocks: "Full roster — unlimited",
    features: [
      "Unlimited campaigns",
      "Unlimited creators",
      "White-glove onboarding",
      "SLA + API access",
      "Custom contracts",
      "Quarterly business reviews",
    ],
    cta: "Talk to us",
    href: "/contact",
  },
];

const CREATOR_TIERS = [
  {
    tier: "Rising",
    commission: "20%",
    keep: "80%",
    unlock: "New creators",
    tone: "cream",
    perks: [
      "Access to all brand briefs",
      "48h payout on delivery",
      "Creator dashboard",
      "Performance analytics",
    ],
  },
  {
    tier: "Icon",
    commission: "15%",
    keep: "85%",
    unlock: "After 5 delivered campaigns",
    tone: "accent",
    perks: [
      "Everything in Rising",
      "Priority brief matching",
      "Performance bonuses",
      "Verified profile badge",
    ],
  },
  {
    tier: "Elite",
    commission: "12%",
    keep: "88%",
    unlock: "After 20 delivered campaigns",
    tone: "pink",
    perks: [
      "Everything in Icon",
      "Invite-only premium briefs",
      "Direct brand relationships",
      "Dedicated account manager",
    ],
  },
  {
    tier: "Legend",
    commission: "10%",
    keep: "90%",
    unlock: "50+ campaigns · top performer",
    tone: "blue",
    perks: [
      "Everything in Elite",
      "Custom rate negotiations",
      "IRL Icons events & drops",
      "Brand equity deal access",
    ],
  },
];

const FAQS = [
  {
    q: "Is there a free trial for brands?",
    a: "Yes — all brand plans include a 14-day free trial. No credit card required to start. You can run real campaigns during the trial.",
  },
  {
    q: "Why is creator profile access gated behind payment?",
    a: "Creator data — audience breakdowns, past campaign results, and contact details — is exclusive to verified brand partners. This protects creators from spam and ensures every connection is a qualified opportunity.",
  },
  {
    q: "When do creators get paid?",
    a: "Within 48 hours of content approval. No invoice chasing, no 30-day net terms. Approval happens within 24h of delivery.",
  },
  {
    q: "Can I cancel or change plans anytime?",
    a: "Yes. All plans are billed monthly and cancel at the end of the billing period. Upgrade or downgrade instantly from your dashboard.",
  },
  {
    q: "How are creators vetted?",
    a: "Every creator is manually reviewed for content quality, engagement authenticity, and brand-safety before they can accept their first campaign. We also monitor ongoing.",
  },
  {
    q: "Does Icons take a cut from brand payments?",
    a: "The platform fee is built into creator payouts — brands pay the quoted rate, creators receive their tier percentage. No hidden fees on either side.",
  },
];

const LOCKED_CREATORS = [
  { img: "/assets/talents/maya.webp",   followers: "412K",  platform: "Instagram" },
  { img: "/assets/talents/kai.webp",   followers: "1.2M",  platform: "YouTube"   },
  { img: "/assets/talents/priya.webp", followers: "289K",  platform: "Instagram" },
  { img: "/assets/talents/theo.webp",   followers: "640K",  platform: "TikTok"    },
  { img: "/assets/talents/nia.webp",   followers: "186K",  platform: "YouTube"   },
  { img: "/assets/talents/diego.webp",   followers: "523K",  platform: "Instagram" },
  { img: "/assets/talents/sasha.webp", followers: "94K",   platform: "TikTok"    },
  { img: "/assets/talents/linh.webp",   followers: "1.8M",  platform: "YouTube"   },
];


const STATS = [
  { value: "$12M+", label: "Paid to creators", tone: "accent" },
  { value: "10K+", label: "Verified creators", tone: "cream" },
  { value: "48h", label: "Delivery to payout", tone: "pink" },
  { value: "94", label: "Creator NPS", tone: "blue" },
];

// CTA colours that read on each sticker tone
const CTA_STYLE: Record<string, React.CSSProperties> = {
  cream: { background: "var(--color-fg)", color: "var(--color-bg)", borderColor: "var(--color-fg)" },
  accent: { background: "#0a0a0a", color: "var(--color-accent)", borderColor: "#0a0a0a" },
  blue: { background: "#f5f1ea", color: "#0a0a0a", borderColor: "#0a0a0a" },
};

/* ─── Page ───────────────────────────────────────────────────────── */
export const PricingPage = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [audience, setAudience] = useState<"brands" | "creators">("brands");

  const pick = (a: "brands" | "creators") => {
    setAudience(a);
    const el = document.getElementById("plans");
    // Lenis ignores scrollIntoView
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: "smooth" });
  };

  // Hero intro: runs once
  useGSAP(
    () => {
      gsap.fromTo(".pr-word > span",
        { opacity: 0, yPercent: 60, rotate: 4 },
        { opacity: 1, yPercent: 0, rotate: 0, duration: 0.85, ease: "power3.out", stagger: 0.07, delay: 0.1, clearProps: "transform,opacity" });
      gsap.fromTo(".pr-fade",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.08, delay: 0.5, clearProps: "transform,opacity" });
      gsap.fromTo(".pr-cover",
        { opacity: 0, y: 40, rotate: 3 },
        { opacity: 1, y: 0, rotate: 0, duration: 1, ease: "power3.out", delay: 0.3, clearProps: "transform,opacity" });
    },
    { scope: ref },
  );

  // Scroll reveals: rerun when the plan set swaps
  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".pr-reveal").forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 36 }, {
          opacity: 1, y: 0, duration: 0.7, ease: "power3.out", clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
    },
    { scope: ref, dependencies: [audience], revertOnUpdate: true },
  );

  const headline = ["Simple", "pricing.", "No", "surprises."];

  return (
    <div ref={ref} className="relative">

      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section className="relative px-6 md:px-12 pt-36 pb-20 md:pb-28 bracket-frame">
        <div className="max-w-[80rem] mx-auto grid lg:grid-cols-[1.1fr_1fr] gap-14 lg:gap-20 items-center">
          <div>
            <div className="pr-fade font-mono text-[12px] tracking-[0.32em] uppercase mb-8 opacity-50">
              Pricing · billed monthly · cancel anytime
            </div>
            <h1 className="font-display italic leading-[0.9] tracking-[-0.03em] mb-8 text-[clamp(3rem,6.5vw,6.25rem)]">
              {headline.map((word, i) => (
                <span key={i} className="pr-word inline-block overflow-hidden align-bottom mr-[0.22em] last:mr-0 pb-[0.06em]">
                  <span className={`inline-block ${i % 2 ? "text-(--color-accent)" : ""}`}>{word}</span>
                </span>
              ))}
            </h1>
            <p className="pr-fade font-sans text-[clamp(1rem,1.3vw,1.15rem)] leading-relaxed text-(--color-muted-fg) max-w-[44ch] mb-10">
              Brands pay a flat monthly plan. Creators join free and keep up to 90% of every deal. No agency markup on either side.
            </p>

            {/* Two doors: each picks the audience and jumps to the plans */}
            <div className="grid sm:grid-cols-2 gap-4 max-w-[36rem]">
              {([
                { a: "brands", label: "For brands", price: "From $299", note: "/mo · 14-day trial", bg: "var(--color-accent)", fg: "#0a0a0a" },
                { a: "creators", label: "For creators", price: "Free", note: "keep up to 90%", bg: "var(--accent2)", fg: "#fff" },
              ] as const).map((d) => (
                <button
                  key={d.a}
                  onClick={() => pick(d.a)}
                  aria-pressed={audience === d.a}
                  className="pr-fade group text-left rounded-[18px] border-2 border-(--color-fg) p-5 transition-transform duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 cursor-pointer"
                  style={{ background: d.bg, color: d.fg, boxShadow: "5px 5px 0 0 var(--color-fg)" }}
                >
                  <span className="flex items-center justify-between font-mono text-[11px] tracking-[0.22em] uppercase opacity-80">
                    {d.label}
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                  <span className="block font-display italic text-[2.25rem] leading-none mt-4">{d.price}</span>
                  <span className="block font-mono text-[11px] tracking-[0.16em] uppercase opacity-75 mt-1.5">{d.note}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Framed video with the Growth plan card pinned on it */}
          <div className="pr-cover relative">
            <div aria-hidden className="absolute inset-0 rounded-[28px] border-2 border-(--color-fg) bg-(--accent4) rotate-[3deg] translate-x-3 translate-y-3" />
            <div className="relative rounded-[28px] border-2 border-(--color-fg) overflow-hidden aspect-[4/5] lg:aspect-auto lg:h-[600px] bg-(--color-panel)">
              <video autoPlay muted loop playsInline poster="/assets/brands/step-brief.webp" className="absolute inset-0 w-full h-full object-cover">
                <source src="/assets/pricing/hero-deal.mp4" type="video/mp4" />
              </video>
              <div aria-hidden className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to top, rgba(10,10,10,0.55) 0%, transparent 40%)" }} />
              <div
                className="absolute bottom-5 left-5 w-60 rounded-2xl border-2 p-4 backdrop-blur-md"
                style={{ background: "rgba(245,241,234,0.88)", borderColor: "#0a0a0a", color: "#0a0a0a", boxShadow: "5px 5px 0 0 #0a0a0a" }}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-60 mb-2">Growth plan</p>
                <p className="font-display italic text-[2.25rem] leading-none">$799<span className="font-mono not-italic text-[0.75rem] opacity-60">/mo</span></p>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] mt-1.5 opacity-60">30 creators per brief</p>
              </div>
            </div>
            <Sparkle size={52} fill="var(--accent2)" className="absolute -top-6 -right-4 rotate-12 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* ── Plans / Tiers ─────────────────────────────────────────── */}
      <section id="plans" className="relative px-6 md:px-12 py-24 md:py-32 border-t border-(--color-border) bracket-frame">
        <div className="max-w-[80rem] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
            <div>
              <div className="font-mono text-[12px] tracking-[0.32em] uppercase mb-4 opacity-50">
                {audience === "brands" ? "plans" : "creator tiers"}
              </div>
              <h2 className="font-display italic text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.92] tracking-[-0.03em]">
                {audience === "brands" ? <>Pick a plan. <span className="text-(--color-accent)">Brief today.</span></> : <>Free to join. <span className="text-(--accent2)">Always.</span></>}
              </h2>
            </div>
            <div
              role="group"
              aria-label="View pricing for"
              className="inline-flex self-start md:self-auto items-center gap-1 p-1 rounded-full border-2 border-(--color-fg) bg-(--color-panel)"
              style={{ boxShadow: "4px 4px 0 0 var(--color-fg)" }}
            >
              {(["brands", "creators"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setAudience(tab)}
                  aria-pressed={audience === tab}
                  className="px-6 py-2.5 rounded-full font-mono text-[11px] tracking-[0.22em] uppercase transition-colors duration-200 cursor-pointer"
                  style={audience === tab ? { background: "var(--color-accent)", color: "#0a0a0a" } : { opacity: 0.6 }}
                >
                  For {tab}
                </button>
              ))}
            </div>
          </div>

          {audience === "brands" ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch pt-4">
                {BRAND_PLANS.map((plan) => (
                  <div key={plan.name} className={`pr-reveal ${plan.highlight ? "md:-translate-y-4" : ""}`}>
                    <div className="sticker relative h-full flex flex-col p-8 md:p-9" data-tone={plan.tone}>
                      {plan.highlight && (
                        <span className="absolute -top-4 left-8 rounded-full border-2 border-[#0a0a0a] bg-[#0a0a0a] text-(--color-accent) px-3.5 py-1 font-mono text-[10px] tracking-[0.22em] uppercase">
                          ✦ Most popular
                        </span>
                      )}
                      <div className="font-mono text-[10px] tracking-[0.28em] uppercase opacity-65 mb-3">{plan.highlight ? "Best for growing teams" : plan.badge}</div>
                      <div className="font-display italic text-[clamp(1.75rem,2.6vw,2.25rem)] leading-none">{plan.name}</div>
                      <div className="flex items-baseline gap-1.5 mt-6">
                        <span className="font-display italic text-[clamp(3rem,5vw,4.25rem)] leading-none tracking-tight">{plan.price}</span>
                        {plan.period && <span className="font-mono text-[0.8rem] opacity-60">{plan.period}</span>}
                      </div>
                      <div className="font-mono text-[10px] tracking-[0.22em] uppercase opacity-65 mt-2">{plan.trial}</div>

                      <div className="flex items-center gap-2 mt-6 px-3 py-2.5 rounded-xl border-2 border-current/25">
                        <Lock className="w-3.5 h-3.5 shrink-0" strokeWidth={2.5} />
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em]">Unlocks {plan.unlocks}</span>
                      </div>

                      <ul className="flex flex-col gap-3 mt-6 mb-8 flex-1">
                        {plan.features.map((f) => (
                          <li key={f} className="flex items-start gap-2.5 font-sans text-[0.95rem] leading-snug">
                            <Check width={16} height={16} strokeWidth={2.5} className="shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>

                      <Link href={plan.href} className="btn-primary justify-center" style={CTA_STYLE[plan.tone]}>
                        {plan.cta}
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              {/* What the plan unlocks: blurred roster peek, no dark band */}
              <div className="pr-reveal mt-16 md:mt-20 rounded-[24px] border-2 border-(--color-fg) bg-(--color-panel) overflow-hidden grid lg:grid-cols-[1fr_1.2fr]" style={{ boxShadow: "6px 6px 0 0 var(--color-fg)" }}>
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <span className="w-12 h-12 rounded-full border-2 border-(--color-fg) bg-(--color-accent) text-[#0a0a0a] flex items-center justify-center mb-6">
                    <Lock className="w-5 h-5" strokeWidth={2.5} />
                  </span>
                  <h3 className="font-display italic text-[clamp(1.75rem,3vw,2.5rem)] leading-[0.95] mb-3">10,000+ creator profiles.</h3>
                  <p className="font-sans text-[1rem] leading-relaxed text-(--color-muted-fg) max-w-[38ch] mb-6">
                    Unlocked the moment your plan is active. Gated so creators get qualified offers, not spam.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Audience analytics", "Past campaigns", "Contact details", "Brand-safety score"].map((t) => (
                      <span key={t} className="rounded-full border-2 border-(--color-fg) px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em]">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-2 p-2 lg:border-l-2 border-t-2 lg:border-t-0 border-(--color-fg)">
                  {LOCKED_CREATORS.map((c, i) => (
                    <div key={i} className="relative aspect-[3/4] rounded-xl overflow-hidden select-none" aria-hidden>
                      <img src={c.img} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover blur-[5px] scale-110" />
                      <span className="absolute top-2 left-2 rounded-full bg-[#f5f1ea]/90 text-[#0a0a0a] px-2 py-0.5 font-mono text-[9px] tracking-[0.1em]">{c.followers}</span>
                      <span className="absolute bottom-2 left-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white drop-shadow">{c.platform}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Tier ladder: what you keep grows as you deliver */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
                {CREATOR_TIERS.map((tier, i) => (
                  <div key={tier.tier} className="pr-reveal">
                    <div className="sticker h-full flex flex-col p-7" data-tone={tier.tone}>
                      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.24em] uppercase opacity-70">
                        <span>Tier {i + 1}</span>
                        <span>{tier.commission} fee</span>
                      </div>
                      <div className="font-display italic text-[clamp(1.6rem,2.4vw,2rem)] leading-none mt-4">{tier.tier}</div>
                      <div className="flex items-baseline gap-2 mt-5">
                        <span className="font-display italic text-[clamp(3rem,4.5vw,4rem)] leading-none tracking-tight">{tier.keep}</span>
                        <span className="font-mono text-[0.75rem] opacity-70">yours</span>
                      </div>
                      {/* keep-meter */}
                      <div className="h-2 rounded-full border-2 border-current mt-4 overflow-hidden">
                        <div className="h-full bg-current" style={{ width: tier.keep }} />
                      </div>
                      <div className="font-mono text-[10px] tracking-[0.18em] uppercase opacity-70 mt-3">{tier.unlock}</div>
                      <ul className="flex flex-col gap-2.5 mt-6 pt-5 border-t-2 border-current/20">
                        {tier.perks.map((p) => (
                          <li key={p} className="flex items-start gap-2 font-sans text-[0.9rem] leading-snug">
                            <Check width={14} height={14} strokeWidth={2.5} className="shrink-0 mt-0.5" />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
              <div className="pr-reveal mt-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 rounded-[24px] border-2 border-(--color-fg) bg-(--color-panel) p-6 md:p-8" style={{ boxShadow: "6px 6px 0 0 var(--color-fg)" }}>
                <p className="font-sans text-[1rem] leading-relaxed max-w-[52ch]">
                  <strong className="font-display italic font-normal text-[1.35rem]">No upfront cost.</strong>{" "}
                  The platform fee comes from your payout, never your pocket. Tiers unlock automatically as you deliver.
                </p>
                <Link href="/talents/apply" className="btn-primary shrink-0">
                  Apply now
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* ── Proof ─────────────────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-24 md:py-32 border-t border-(--color-border) bracket-frame">
        <div className="max-w-[80rem] mx-auto grid lg:grid-cols-[1fr_1fr] gap-8 lg:gap-12 items-stretch">
          <figure className="pr-reveal rounded-[24px] border-2 border-(--color-fg) bg-(--color-panel) overflow-hidden grid sm:grid-cols-[0.8fr_1fr]" style={{ boxShadow: "6px 6px 0 0 var(--color-fg)" }}>
            <img src="/assets/pricing/portrait-growth.webp" alt="Head of Growth at a Series B DTC brand" loading="lazy" className="w-full h-full min-h-[260px] object-cover sm:border-r-2 border-b-2 sm:border-b-0 border-(--color-fg)" />
            <div className="p-7 md:p-8 flex flex-col">
              <span aria-hidden className="font-display italic text-[4.5rem] leading-[0.6] text-(--color-accent)">&ldquo;</span>
              <blockquote className="font-display italic text-[clamp(1.25rem,1.8vw,1.6rem)] leading-snug mt-4">
                We switched from an agency model to Icons and cut our cost-per-acquisition by 60%.
              </blockquote>
              <figcaption className="mt-auto pt-6 font-mono text-[11px] tracking-[0.16em] uppercase opacity-60">
                Head of Growth · Series B DTC brand
              </figcaption>
            </div>
          </figure>

          <div className="grid grid-cols-2 gap-5">
            {STATS.map((s) => (
              <div key={s.label} className="pr-reveal sticker flex flex-col justify-between p-6 min-h-[150px]" data-tone={s.tone}>
                <span className="font-display italic text-[clamp(2.5rem,4vw,3.5rem)] leading-none">{s.value}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-75 mt-4">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-24 md:py-32 border-t border-(--color-border) bracket-frame">
        <div className="max-w-[80rem] mx-auto grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-20">
          <div className="lg:sticky lg:top-32 self-start flex flex-col gap-8">
            <div className="pr-reveal">
              <div className="font-mono text-[12px] tracking-[0.32em] uppercase mb-4 opacity-50">faq</div>
              <h2 className="font-display italic text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.92] tracking-[-0.03em]">
                Money <span className="text-(--color-accent)">questions.</span>
              </h2>
              <p className="mt-5 text-[1.05rem] leading-relaxed text-(--color-muted-fg) max-w-[34ch]">
                Trials, payouts, fees and cancelling, answered straight.
              </p>
            </div>
            <Link
              href="/contact"
              className="pr-reveal group flex items-center gap-4 rounded-[18px] border-2 border-(--color-fg) bg-(--color-panel) p-5 transition-transform duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5"
              style={{ boxShadow: "5px 5px 0 0 var(--color-fg)" }}
            >
              <span className="w-12 h-12 shrink-0 rounded-full border-2 border-(--color-fg) bg-(--accent3) text-white flex items-center justify-center">
                <Sparkle size={20} fill="currentColor" />
              </span>
              <span className="flex-1">
                <span className="block font-display italic text-[1.25rem] leading-tight">Need a custom plan?</span>
                <span className="block text-[0.9rem] text-(--color-muted-fg)">Agencies and large teams, talk to us.</span>
              </span>
              <ArrowUpRight className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
          <FaqCards items={FAQS} idPrefix="pr-faq" revealClassName="pr-reveal" />
        </div>
      </section>

      <PickYourSide revealClassName="pr-reveal" />
    </div>
  );
};
