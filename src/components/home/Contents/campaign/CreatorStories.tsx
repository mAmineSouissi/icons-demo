import React, { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Sparkle } from "@/components/ui/Sparkle";
import { dur, ease, stagger } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const stories = [
  {
    brand: "GlowBeauty",
    category: "Beauty & Lifestyle",
    metric: "3.2M",
    metricLabel: "Impressions",
    quote: "Icons matched us with creators who actually understood our brand voice. Content went live in 4 days.",
    attribution: "Jamie C., Head of Growth",
    img: "/assets/story-creator-1.png",
    tone: "gradient-warm",
  },
  {
    brand: "TrailRunner",
    category: "Sports & Fitness",
    metric: "18K",
    metricLabel: "New sign-ups",
    quote: "We ran a 30-creator campaign and saw 42% lower CPM vs. paid ads. Now we brief monthly.",
    attribution: "Sam K., CMO",
    img: "/assets/story-creator-2.png",
    tone: "gradient-cool",
  },
];

export const CreatorStories = () => {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".cs-card").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 60, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: dur.slow,
            ease: ease.out,
            delay: i * stagger.normal,
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              toggleActions: "play none none none",
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".cs-metric").forEach((el, i) => {
        gsap.fromTo(
          el,
          { scale: 0.5, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: dur.base,
            ease: ease.bounce,
            delay: 0.3 + i * 0.15,
            scrollTrigger: {
              trigger: ".cs-grid",
              start: "top 85%",
              toggleActions: "play none none none",
              once: true,
            },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      className="relative px-6 md:px-10 py-20 md:py-28 overflow-hidden border-t border-b border-(--color-border)"
      style={{ background: "var(--color-bg)", color: "var(--color-fg)" }}
    >
      <Sparkle
        size={48}
        fill="var(--accent4)"
        className="absolute top-12 right-[8%] rotate-12 opacity-40 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <div className="mb-5">
              <span className="eyebrow inline-flex items-center gap-2.5" style={{ color: "var(--color-fg)" }}>
                <span className="chip-dot" style={{ background: "var(--color-accent)" }} />
                Results
              </span>
            </div>
            <h2
              className="font-display italic leading-[0.92] tracking-[-0.03em]"
              style={{ fontSize: "clamp(2.5rem,6vw,5rem)", color: "var(--color-fg)" }}
            >
              Real campaigns.
              <br />
              Real numbers.
            </h2>
          </div>
          <p
            className="hidden md:block font-mono text-[12px] tracking-wide leading-relaxed max-w-xs self-end"
            style={{ color: "color-mix(in srgb, var(--color-fg) 50%, transparent)" }}
          >
            No projections. No cherry-picked outliers. Two honest campaign breakdowns.
          </p>
        </div>

        <div className="cs-grid grid grid-cols-1 md:grid-cols-2 gap-6">
          {stories.map((s) => (
            <article
              key={s.brand}
              className="cs-card relative overflow-hidden rounded-2xl border-2 border-(--color-fg)/15"
              style={{ background: "color-mix(in srgb, var(--color-fg) 8%, transparent)" }}
            >
              <style>{`
                .cs-img-wrap { position: relative; height: 240px; overflow: hidden; }
                @media (min-width: 768px) { .cs-img-wrap { height: 280px; } }
              `}</style>

              <div className="cs-img-wrap">
                <img
                  src={s.img}
                  alt={`${s.brand} campaign creator`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                  style={{ filter: "brightness(0.85) saturate(0.9)" }}
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)" }}
                />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                  <div>
                    <span
                      className="font-mono text-[11px] uppercase tracking-[0.25em] block mb-1"
                      style={{ color: "rgba(255,255,255,0.6)" }}
                    >
                      {s.category}
                    </span>
                    <span className="font-display italic text-2xl text-white leading-none">
                      {s.brand}
                    </span>
                  </div>
                  <div className="cs-metric text-right">
                    <span
                      className="font-display italic block leading-none"
                      style={{ fontSize: "clamp(2rem,4vw,3rem)", color: "var(--color-accent)" }}
                    >
                      {s.metric}
                    </span>
                    <span
                      className="font-mono text-[11px] uppercase tracking-[0.2em]"
                      style={{ color: "rgba(255,255,255,0.65)" }}
                    >
                      {s.metricLabel}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-8">
                <blockquote
                  className="font-display italic text-lg md:text-xl leading-snug mb-4"
                  style={{ color: "var(--color-fg)" }}
                >
                  &ldquo;{s.quote}&rdquo;
                </blockquote>
                <cite
                  className="font-mono text-[11px] tracking-[0.15em] not-italic block"
                  style={{ color: "color-mix(in srgb, var(--color-fg) 50%, transparent)" }}
                >
                  — {s.attribution}
                </cite>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link href="/brands" className="btn-ghost group" style={{ borderColor: "color-mix(in srgb, var(--color-fg) 30%, transparent)", color: "var(--color-fg)" }}>
            See all results
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};
