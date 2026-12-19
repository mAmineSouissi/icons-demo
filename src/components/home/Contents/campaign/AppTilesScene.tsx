import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { ease } from "@/lib/motion";

// Same roster + portraits as the Talents page, so the home teaser matches what you click into.
const CREATORS = [
  { name: "Maya R.", niche: "Books & culture", followers: "412K", platform: "Instagram", img: "/assets/talents/maya.webp" },
  { name: "Kai L.", niche: "Travel & food", followers: "1.2M", platform: "YouTube", img: "/assets/talents/kai.webp" },
  { name: "Priya N.", niche: "Beauty & wellness", followers: "289K", platform: "Instagram", img: "/assets/talents/priya.webp" },
  { name: "Theo W.", niche: "Fitness coaching", followers: "640K", platform: "TikTok", img: "/assets/talents/theo.webp" },
  { name: "Nia O.", niche: "Craft & DIY", followers: "186K", platform: "YouTube", img: "/assets/talents/nia.webp" },
  { name: "Diego A.", niche: "Streetwear & design", followers: "523K", platform: "Instagram", img: "/assets/talents/diego.webp" },
  { name: "Sasha M.", niche: "Coffee & rituals", followers: "94K", platform: "TikTok", img: "/assets/talents/sasha.webp" },
  { name: "Linh P.", niche: "Recipes & home", followers: "1.8M", platform: "YouTube", img: "/assets/talents/linh.webp" },
];

const PILL = [
  { bg: "var(--accent)", fg: "#0a0a0a" },
  { bg: "var(--accent2)", fg: "#fff" },
  { bg: "var(--accent4)", fg: "#0a0a0a" },
  { bg: "var(--accent3)", fg: "#fff" },
];

const words = ["Talent", "meets", "brands.", "Things", "get", "loud."];

export const AppTilesScene = () => {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const st = { trigger: ref.current, start: "top 78%" };
      gsap.from(".aptsection-word", { yPercent: 110, duration: 1.0, ease: ease.cinematic, stagger: 0.08, scrollTrigger: st });
      gsap.from(".aptsection-sub", { opacity: 0, y: 18, duration: 0.7, ease: ease.out, delay: 0.45, stagger: 0.1, scrollTrigger: st });
      gsap.from(".apt-card", {
        opacity: 0, y: 60, duration: 0.9, ease: ease.out, stagger: 0.06,
        scrollTrigger: { trigger: ".apt-track", start: "top 90%" },
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative pt-28 md:pt-36 pb-16 md:pb-24 bg-(--color-bg) text-(--color-fg) overflow-hidden">
      <style>{`
        @keyframes apt-marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        .apt-track { animation: apt-marquee 60s linear infinite; }
        .apt-marquee:hover .apt-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .apt-track { animation: none; } }
      `}</style>

      {/* Headline */}
      <div className="px-6 md:px-10 max-w-7xl mx-auto">
        <h2 className="font-display leading-[0.88] tracking-tight" style={{ fontSize: "clamp(2.8rem, 8.5vw, 9rem)" }}>
          {words.map((word, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.2em] last:mr-0 pb-[0.06em]">
              <span className="aptsection-word inline-block" style={{ color: word === "loud." ? "var(--accent)" : undefined }}>
                {word}
              </span>
            </span>
          ))}
        </h2>

        <div className="mt-10 md:mt-12 pt-6 border-t-2 border-(--color-fg) flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="aptsection-sub text-[clamp(1.05rem,1.6vw,1.35rem)] leading-snug max-w-[34ch]">
            Real creators, matched to real briefs, <span className="bg-(--color-accent) text-[#0a0a0a] px-1.5 rounded-md whitespace-nowrap">paid in 48h.</span>
          </p>
          <div className="aptsection-sub flex items-center gap-6">
            <Link
              href="/talents"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-(--color-fg) bg-(--color-accent) px-5 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#0a0a0a] transition-transform duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5"
              style={{ boxShadow: "4px 4px 0 0 var(--color-fg)" }}
            >
              Meet the talent
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Creator cards marquee */}
      <div className="apt-marquee relative mt-12 md:mt-16 overflow-hidden" role="region" aria-label="Featured creators">
        <div aria-hidden className="absolute inset-y-0 left-0 z-10 pointer-events-none w-12 md:w-[120px]" style={{ background: "linear-gradient(to right, var(--color-bg), transparent)" }} />
        <div aria-hidden className="absolute inset-y-0 right-0 z-10 pointer-events-none w-12 md:w-[120px]" style={{ background: "linear-gradient(to left, var(--color-bg), transparent)" }} />

        <div className="apt-track flex w-max gap-6 py-6">
          {[0, 1].map((copy) =>
            CREATORS.map((c, i) => {
              const pill = PILL[i % PILL.length];
              return (
                <Link
                  key={`${copy}-${c.name}`}
                  href="/talents"
                  aria-hidden={copy === 1 || undefined}
                  tabIndex={copy === 1 ? -1 : undefined}
                  className={`apt-card group relative shrink-0 w-[230px] md:w-[270px] aspect-[3/4] rounded-[20px] border-2 border-(--color-fg) overflow-hidden transition-transform duration-300 hover:-translate-y-2 ${i % 2 ? "rotate-[1.2deg]" : "-rotate-[1.2deg]"} hover:rotate-0`}
                  style={{ boxShadow: "6px 6px 0 0 var(--color-fg)" }}
                >
                  <img src={c.img} alt={`${c.name}, ${c.niche} creator`} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
                  <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.15) 45%, transparent 65%)" }} />
                  <span className="absolute top-3.5 left-3.5 rounded-full border-2 border-[#0a0a0a] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em]" style={{ background: pill.bg, color: pill.fg }}>
                    {c.platform}
                  </span>
                  <div className="absolute inset-x-4 bottom-4" style={{ color: "#f5f1ea" }}>
                    <div className="flex items-end justify-between gap-2">
                      <span className="font-display italic text-[1.5rem] leading-none">{c.name}</span>
                      <span className="font-display text-[1.1rem] leading-none tabular-nums">{c.followers}</span>
                    </div>
                    <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] opacity-75">{c.niche}</span>
                  </div>
                </Link>
              );
            }),
          )}
        </div>
      </div>
    </section>
  );
};
