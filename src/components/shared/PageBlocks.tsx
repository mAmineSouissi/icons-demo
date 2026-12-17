import type { ComponentType, ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

/* Presentation blocks shared by the Brands and Talents pages. */

const SHADOW = "6px 6px 0 0 var(--color-fg)";

/** Eyebrow + h2 on the left, short side copy on the right. */
export const SectionHead = ({ eyebrow, title, side, reveal = "" }: { eyebrow: string; title: ReactNode; side?: ReactNode; reveal?: string }) => (
  <div className={`${reveal} flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16`}>
    <div>
      <div className="font-mono text-[12px] tracking-[0.32em] uppercase mb-4 opacity-50">{eyebrow}</div>
      <h2 className="font-display italic text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.92] tracking-[-0.03em] max-w-[18ch]">{title}</h2>
    </div>
    {side && <p className="text-[1.05rem] leading-relaxed text-(--color-muted-fg) max-w-[34ch]">{side}</p>}
  </div>
);

/** Rounded framed video with a tilted colour card behind it; children float on top. */
export const HeroMedia = ({ video, poster, back, children }: { video: string; poster: string; back: string; children?: ReactNode }) => (
  <div className="relative">
    <div aria-hidden className="absolute inset-0 rounded-[28px] border-2 border-(--color-fg) rotate-[3deg] translate-x-3 translate-y-3" style={{ background: back }} />
    <div className="relative rounded-[28px] border-2 border-(--color-fg) overflow-hidden aspect-[4/5] lg:aspect-auto lg:h-[620px] bg-(--color-panel)">
      <video autoPlay muted loop playsInline poster={poster} className="absolute inset-0 w-full h-full object-cover">
        <source src={video} type="video/mp4" />
      </video>
      <div aria-hidden className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to top, rgba(10,10,10,0.5) 0%, transparent 40%)" }} />
      {children}
    </div>
  </div>
);

/** Cream glass card used over hero video. */
export const FloatCard = ({ className = "", children }: { className?: string; children: ReactNode }) => (
  <div
    className={`absolute rounded-2xl border-2 p-4 backdrop-blur-md ${className}`}
    style={{ background: "rgba(245,241,234,0.88)", borderColor: "#0a0a0a", color: "#0a0a0a", boxShadow: "5px 5px 0 0 #0a0a0a" }}
  >
    {children}
  </div>
);

export const StatStickers = ({ items, reveal = "" }: { items: { value: string; label: string; sub: string; tone: string }[]; reveal?: string }) => (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-6">
    {items.map((s) => (
      <div key={s.label} className={`${reveal} sticker flex flex-col p-7 md:p-8 min-h-[190px]`} data-tone={s.tone}>
        <span className="font-display italic text-[clamp(3rem,5.5vw,4.75rem)] leading-none tracking-tight">{s.value}</span>
        <span className="mt-auto pt-6 font-sans text-[1rem] font-medium">{s.label}</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-70 mt-1">{s.sub}</span>
      </div>
    ))}
  </div>
);

/** Infinite text marquee (CSS only, pauses on hover, off for reduced motion). */
export const Marquee = ({ items, accentEvery = 0, label }: { items: string[]; accentEvery?: number; label: string }) => (
  <div className="pb-marquee relative overflow-hidden py-7 border-y border-(--color-border)" role="region" aria-label={label}>
    <style>{`
      @keyframes pb-marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
      .pb-track { animation: pb-marquee 45s linear infinite; }
      .pb-marquee:hover .pb-track { animation-play-state: paused; }
      @media (prefers-reduced-motion: reduce) { .pb-track { animation: none; } }
    `}</style>
    <div aria-hidden className="absolute inset-y-0 left-0 w-24 z-10 pointer-events-none" style={{ background: "linear-gradient(to right, var(--color-bg), transparent)" }} />
    <div aria-hidden className="absolute inset-y-0 right-0 w-24 z-10 pointer-events-none" style={{ background: "linear-gradient(to left, var(--color-bg), transparent)" }} />
    <div className="pb-track flex items-center gap-12 whitespace-nowrap w-max">
      {[...items, ...items].map((t, i) => (
        <span key={i} aria-hidden={i >= items.length} className="flex items-center gap-12">
          <span
            className="font-display italic text-[clamp(1.75rem,3.2vw,2.75rem)] leading-none"
            style={accentEvery && i % accentEvery === 0 ? { color: "var(--color-accent)" } : { opacity: 0.35 }}
          >
            {t}
          </span>
          <span aria-hidden className="text-(--color-accent) text-[1.25rem]">✦</span>
        </span>
      ))}
    </div>
  </div>
);

export const StepCards = ({ items, reveal = "" }: { items: { img: string; alt: string; title: string; body: string; stat?: string; tone: string }[]; reveal?: string }) => (
  <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
    {items.map((s, i) => (
      <li key={s.title} className={`${reveal} group sticker flex flex-col overflow-hidden`} data-tone={s.tone}>
        <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-(--color-fg)">
          <img src={s.img} alt={s.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none" />
          <span className="absolute top-4 left-4 w-11 h-11 rounded-full border-2 border-[#0a0a0a] bg-[#f5f1ea] text-[#0a0a0a] flex items-center justify-center font-display italic text-[1.25rem]">
            {i + 1}
          </span>
          {s.stat && (
            <span className="absolute bottom-4 right-4 rounded-full border-2 border-[#0a0a0a] bg-[#f5f1ea] text-[#0a0a0a] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em]">
              {s.stat}
            </span>
          )}
        </div>
        <div className="p-7 md:p-8 flex flex-col gap-3">
          <h3 className="font-display italic text-[clamp(1.75rem,2.6vw,2.25rem)] leading-none">{s.title}</h3>
          <p className="font-sans text-[1rem] leading-relaxed opacity-80">{s.body}</p>
        </div>
      </li>
    ))}
  </ol>
);

export const BenefitCards = ({
  items,
  reveal = "",
}: {
  items: { Mark: ComponentType<{ color: string }>; title: string; body: string; tone: string }[];
  reveal?: string;
}) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    {items.map(({ Mark, title, body, tone }, i) => (
      <div key={title} className={`${reveal} sticker relative flex flex-col p-8 md:p-10 min-h-[260px] overflow-hidden`} data-tone={tone}>
        <span aria-hidden className="absolute -top-4 right-5 font-display italic text-[8rem] leading-none opacity-15 select-none">{i + 1}</span>
        <span className="w-14 h-14 rounded-2xl border-2 border-current flex items-center justify-center [&_svg]:w-7 [&_svg]:h-7">
          <Mark color="currentColor" />
        </span>
        <h3 className="mt-auto pt-8 font-display italic text-[clamp(1.75rem,2.6vw,2.4rem)] leading-[1.02]">{title}</h3>
        <p className="mt-3 font-sans text-[1rem] leading-relaxed opacity-80 max-w-[40ch]">{body}</p>
      </div>
    ))}
  </div>
);

export const QuoteCard = ({ img, alt, quote, name, role, reveal = "" }: { img: string; alt: string; quote: string; name: string; role: string; reveal?: string }) => (
  <figure className={`${reveal} rounded-[28px] border-2 border-(--color-fg) bg-(--color-panel) overflow-hidden grid md:grid-cols-[0.85fr_1.15fr]`} style={{ boxShadow: SHADOW }}>
    <img src={img} alt={alt} loading="lazy" className="w-full h-full min-h-[320px] object-cover md:border-r-2 border-b-2 md:border-b-0 border-(--color-fg)" />
    <div className="p-8 md:p-12 flex flex-col">
      <span aria-hidden className="font-display italic text-[6rem] leading-[0.6] text-(--color-accent)">&ldquo;</span>
      <blockquote className="font-display italic text-[clamp(1.5rem,2.6vw,2.4rem)] leading-[1.15] mt-4">{quote}</blockquote>
      <figcaption className="mt-auto pt-8">
        <span className="block font-sans font-medium text-[1.05rem]">{name}</span>
        <span className="block font-mono text-[11px] tracking-[0.16em] uppercase opacity-60 mt-1">{role}</span>
      </figcaption>
    </div>
  </figure>
);

/** One-door CTA: colour card with copy left, photo right. */
export const SideCta = ({ eyebrow, title, line, href, cta, img, bg, fg, reveal = "" }: { eyebrow: string; title: ReactNode; line: string; href: string; cta: string; img: string; bg: string; fg: string; reveal?: string }) => (
  <section className="px-6 md:px-12 py-24 md:py-32 border-t border-(--color-border) bracket-frame">
    <div className={`${reveal} max-w-[80rem] mx-auto rounded-[28px] border-2 border-(--color-fg) overflow-hidden grid md:grid-cols-[1.2fr_1fr]`} style={{ background: bg, color: fg, boxShadow: "8px 8px 0 0 var(--color-fg)" }}>
      <div className="p-8 md:p-14 flex flex-col justify-center gap-6">
        <div className="font-mono text-[11px] tracking-[0.32em] uppercase opacity-70">✦ {eyebrow}</div>
        <h2 className="font-display italic text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.92] tracking-[-0.03em]">{title}</h2>
        <p className="font-sans text-[1.05rem] leading-relaxed opacity-85 max-w-[40ch]">{line}</p>
        <Link
          href={href}
          className="group self-start inline-flex items-center gap-2 rounded-full border-2 border-[#0a0a0a] bg-[#0a0a0a] text-[#f5f1ea] px-6 py-3 font-mono text-[12px] uppercase tracking-[0.18em] transition-transform duration-200 hover:-translate-y-0.5"
        >
          {cta}
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
      <img src={img} alt="" loading="lazy" className="w-full h-full min-h-[280px] object-cover md:border-l-2 border-t-2 md:border-t-0 border-(--color-fg)" />
    </div>
  </section>
);
