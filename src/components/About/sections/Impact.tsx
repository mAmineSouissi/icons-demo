import { Sparkle } from "@/components/ui/Sparkle";

// Headline numbers live in the PowerStrip at the top of the page; this section is the people behind them.
const stories = [
  {
    quote: "Icons let me quit my part-time job and do content full-time. I shipped 8 campaigns in my first 3 months.",
    name: "Priya N.",
    role: "Beauty creator, 289K followers",
    side: "Creator",
    img: "/assets/talents/priya.webp",
    tone: { bg: "var(--accent2)", fg: "#fff" },
  },
  {
    quote: "We replaced our entire influencer agency with Icons. Same results, 40% lower cost, zero contract drama.",
    name: "Sam K.",
    role: "CMO, TrailRunner",
    side: "Brand",
    img: "/assets/about/story-sam.webp",
    tone: { bg: "var(--accent)", fg: "#0a0a0a" },
  },
];

export const Impact = () => (
  <section className="relative overflow-hidden border-t border-(--color-border) py-24 md:py-32 px-6 md:px-12">
    <Sparkle size={48} fill="var(--accent4)" className="absolute top-12 right-[8%] rotate-12 opacity-60 pointer-events-none" />

    <div className="max-w-[80rem] mx-auto">
      <div className="mb-12 md:mb-16">
        <div className="font-mono text-[12px] tracking-[0.32em] uppercase mb-4 opacity-50 sec-reveal">impact</div>
        <h2 className="sec-reveal font-display italic leading-[0.92] tracking-[-0.03em] text-[clamp(2.25rem,5vw,4.5rem)]">
          Real people. Real money.
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {stories.map((s) => (
          <figure
            key={s.name}
            className="sec-reveal grid grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] rounded-[24px] border-2 border-(--color-fg) overflow-hidden bg-(--color-panel)"
            style={{ boxShadow: "8px 8px 0 0 var(--color-fg)" }}
          >
            <div className="relative min-h-[260px] border-b-2 sm:border-b-0 sm:border-r-2 border-(--color-fg)">
              <img src={s.img} alt={s.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
              <span
                className="absolute top-4 left-4 rounded-full border-2 border-[#0a0a0a] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em]"
                style={{ background: s.tone.bg, color: s.tone.fg }}
              >
                {s.side}
              </span>
            </div>
            <div className="flex flex-col justify-between gap-8 p-7 md:p-8">
              <span aria-hidden className="font-display italic text-[4rem] leading-[0.6] text-(--color-accent)">&ldquo;</span>
              <blockquote className="font-display italic text-[clamp(1.25rem,1.9vw,1.6rem)] leading-[1.2]">{s.quote}</blockquote>
              <figcaption className="pt-4 border-t border-(--color-border)">
                <span className="block font-medium text-[1rem]">{s.name}</span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-(--color-muted-fg) mt-0.5">{s.role}</span>
              </figcaption>
            </div>
          </figure>
        ))}
      </div>
    </div>
  </section>
);
