import { Sparkle } from "@/components/ui/Sparkle";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export const Hero = () => {
  return (
    <section
      className="relative py-32 px-6 md:px-12 overflow-hidden bracket-frame"
      style={{ background: "var(--color-bg)" }}
    >
      {/* Accent orb — scoped to hero only */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-[10%] left-[4vw] w-[28rem] h-[28rem] rounded-full blur-[120px] opacity-20 z-0"
        style={{ background: "var(--accent)" }}
      />

      <Sparkle
        size={56}
        fill="var(--accent2)"
        className="absolute top-20 right-[12%] rotate-12 opacity-55 pointer-events-none"
      />
      <Sparkle
        size={42}
        fill="var(--accent4)"
        className="absolute bottom-20 left-[7%] -rotate-6 opacity-55 pointer-events-none"
      />
      <Sparkle
        size={28}
        fill="var(--accent3)"
        className="absolute top-1/2 left-[20%] rotate-45 opacity-40 pointer-events-none"
      />

      {/* Polaroid stack — the people Icons is for */}
      <div aria-hidden className="hidden lg:block absolute right-[6%] top-1/2 -translate-y-1/2 w-[22rem] h-[26rem] z-0">
        {[
          { src: "/assets/talents/nia.webp", cls: "left-0 top-6 -rotate-6" },
          { src: "/assets/talents/theo.webp", cls: "right-0 top-0 rotate-6" },
          { src: "/assets/talents/priya.webp", cls: "left-14 bottom-0 rotate-[-1deg]" },
        ].map((p) => (
          <div
            key={p.src}
            className={`ab-hero-badge absolute ${p.cls} w-48 rounded-2xl border-2 border-(--color-fg) p-2 pb-8`}
            style={{ background: "var(--color-bg)", boxShadow: "6px 6px 0 0 var(--color-fg)" }}
          >
            <img src={p.src} alt="" className="w-full aspect-[3/4] object-cover rounded-xl" />
          </div>
        ))}
      </div>

      <div className="max-w-[80rem] mx-auto relative z-10">
        <div className="font-mono text-[12px] tracking-[0.32em] uppercase mb-6 opacity-50">
          about icons
        </div>

        {/* Audience badges */}
        <div className="flex flex-wrap gap-2 mb-8">
          {["For brands", "For talent"].map((label) => (
            <span
              key={label}
              className="ab-hero-badge sticker px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em]"
              data-tone="cream"
            >
              {label}
            </span>
          ))}
        </div>

        <h1
          className="font-display italic leading-[0.88] tracking-[-0.03em] mb-8 lg:max-w-[62%]"
          style={{ fontSize: "clamp(3rem,7.5vw,7.5rem)" }}
        >
          {["We're", "not an", "agency.", "We never", "will be."].map(
            (word, i) => (
              <span
                key={i}
                className="ab-word inline-block align-bottom mr-[0.22em] last:mr-0"
              >
                {word}
              </span>
            ),
          )}
        </h1>

        <p className="ab-hero-sub text-[clamp(1.05rem,1.5vw,1.3rem)] leading-relaxed text-(--color-muted-fg) max-w-[40ch] mb-10">
          The platform built for the people doing the actual work: creators who make it, and brands who pay for it.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4">
          <Link href="/brief-builder" className="ab-hero-cta btn-primary">
            Start a campaign
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link href="/talents/apply" className="ab-hero-cta btn-ghost">
            Join as creator
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
