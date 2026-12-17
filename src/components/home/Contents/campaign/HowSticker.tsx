import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useEntrance, useIdleLoop } from "@/hooks/animations";
import { dur, ease } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Step = {
  no: string;
  badge: string;
  title: string;
  line: string;
  tags: string[];
  accent: string;
  accentText: string;
  img: string;
  alt: string;
};

const STEPS: Step[] = [
  {
    no: "01",
    badge: "Apply in 60 seconds",
    title: "Show us the vibe, skip the resume",
    line: "A clip, your handles and your niche. That's the whole application.",
    tags: ["No portfolio", "1 reel + 3 posts", "Approved in 48h"],
    accent: "oklch(0.7823 0.0488 220.2338)",
    accentText: "#0a0a0a",
    img: "/assets/step1-apply.png",
    alt: "Creator applying from her phone",
  },
  {
    no: "02",
    badge: "Get matched to brands",
    title: "Real briefs. Real rates. Public.",
    line: "Paid campaigns picked for your audience. Accept or skip.",
    tags: ["Rates up-front", "Niche-matched", "Zero penalty to skip"],
    accent: "#ff3d8b",
    accentText: "#0a0a0a",
    img: "/assets/step2-match.png",
    alt: "Moodboard of a brand brief",
  },
  {
    no: "03",
    badge: "Ship it & get paid",
    title: "Money hits before the algorithm cools",
    line: "Film it your way. Paid the moment it's approved.",
    tags: ["48h reviews", "Paid on approval", "Viral bonuses"],
    accent: "#2560e6",
    accentText: "#ffffff",
    img: "/assets/step3-create.png",
    alt: "Creator filming content",
  },
  {
    no: "04",
    badge: "Grow with us",
    title: "Your roster grows, your rate grows",
    line: "Every campaign unlocks the next tier.",
    tags: ["Rate bumps", "Invite-only briefs", "IRL events"],
    accent: "#f5c518",
    accentText: "#0a0a0a",
    img: "/assets/step4-grow.png",
    alt: "Creators at an Icons meetup",
  },
];

// sticky offset below the navbar; each later card sits a little lower so the stack edges peek out
const TOP = 110;
const PEEK = 22;

export const HowSticker = () => {
  const ref = React.useRef<HTMLElement>(null);

  useEntrance({
    scope: ref,
    selector: ".how-headline",
    y: 30,
    duration: dur.base + 0.1,
    ease: "power3.out",
    scrollTrigger: { start: "top 75%" },
  });

  useIdleLoop({ scope: ref, selector: ".stack-badge", rotate: "+=3", duration: 2.2 });

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".how-card");
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        cards.forEach((card, i) => {
          // the photo drifts inside its frame while the card is on screen
          gsap.fromTo(
            card.querySelector(".how-photo-img"),
            { yPercent: -6 },
            { yPercent: 6, ease: ease.scrub, scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } },
          );
          const next = cards[i + 1];
          if (!next) return;
          // as the next card slides over, this one sinks back
          gsap.to(card.querySelector(".how-card-body"), {
            scale: 1 - (cards.length - i) * 0.03,
            ease: ease.scrub,
            scrollTrigger: { trigger: next, start: "top 70%", end: `top ${TOP + (i + 1) * PEEK}px`, scrub: true },
          });
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative px-4 md:px-12 pt-16 pb-[12vh]" style={{ background: "var(--color-bg)" }}>
      <div className="max-w-6xl mx-auto">
        <h2 className="how-headline font-display italic text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.03em] max-w-4xl mb-10 md:mb-14">
          Your creators go through&nbsp;
          <span className="relative inline-block">
            <span className="relative z-10">this.</span>
            <span aria-hidden className="absolute inset-x-0 bottom-1 h-3 z-0" style={{ background: "var(--accent)" }} />
          </span>
        </h2>

        <div className="flex flex-col gap-[8vh]">
          {STEPS.map((step, i) => (
            <article key={step.no} className="how-card sticky" style={{ top: TOP + i * PEEK }}>
              <div
                className="how-card-body relative origin-top rounded-[24px] border-2 border-(--color-fg) overflow-hidden"
                style={{ background: "#0a0a0a", boxShadow: "10px 10px 0 0 var(--color-fg)" }}
              >
                {/* backdrop: same photo, heavily blurred and tinted with the step colour */}
                <img
                  src={step.img}
                  alt=""
                  aria-hidden
                  className="absolute inset-0 w-full h-full object-cover scale-125"
                  style={{ filter: "blur(28px) saturate(1.3)" }}
                />
                <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(110deg, rgba(10,10,10,0.88) 0%, rgba(10,10,10,0.6) 55%, rgba(10,10,10,0.35) 100%)" }} />
                <div aria-hidden className="absolute -left-24 -bottom-24 w-[28rem] h-[28rem] rounded-full opacity-35" style={{ background: step.accent, filter: "blur(90px)" }} />

                <div className="relative grid md:grid-cols-[1.15fr_1fr] gap-8 md:gap-12 items-center p-6 md:p-12 md:min-h-[min(64vh,560px)]" style={{ color: "#f5f1ea" }}>
                  <div className="flex flex-col gap-5 order-2 md:order-1">
                    <div className="flex items-center gap-3">
                      <span
                        className="stack-badge inline-block px-4 py-1.5 rounded-full border-2 font-mono text-xs tracking-[0.25em] uppercase -rotate-3"
                        style={{ background: step.accent, color: step.accentText, borderColor: "#0a0a0a", boxShadow: "3px 3px 0 0 #0a0a0a" }}
                      >
                        {step.badge}
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.25em] uppercase opacity-60">
                        {step.no} / {String(STEPS.length).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="font-display italic text-[clamp(1.9rem,3.6vw,3.25rem)] leading-[1.0] tracking-[-0.02em]">
                      {step.title}
                    </h3>
                    <p className="font-sans text-base md:text-lg leading-relaxed max-w-md" style={{ color: "rgba(245,241,234,0.8)" }}>
                      {step.line}
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {step.tags.map((t) => (
                        <li
                          key={t}
                          className="font-mono text-[11px] tracking-[0.12em] uppercase px-3 py-1.5 rounded-full border"
                          style={{ borderColor: "rgba(245,241,234,0.3)", background: "rgba(245,241,234,0.08)" }}
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* sharp photo, presented as a tilted print with the big step number tucked behind */}
                  <div className="relative order-1 md:order-2 flex justify-center">
                    <span
                      aria-hidden
                      className="absolute -top-6 right-0 md:-right-2 font-display italic leading-none text-[clamp(6rem,14vw,11rem)] select-none"
                      style={{ color: step.accent, opacity: 0.9 }}
                    >
                      {step.no}
                    </span>
                    <figure
                      className={`relative w-[62%] md:w-[78%] max-w-[340px] aspect-[4/5] rounded-[18px] overflow-hidden border-[3px] ${i % 2 ? "rotate-2" : "-rotate-2"}`}
                      style={{ borderColor: "#f5f1ea", boxShadow: `8px 8px 0 0 ${step.accent}, 0 30px 60px -20px rgba(0,0,0,0.6)` }}
                    >
                      <img src={step.img} alt={step.alt} loading="lazy" className="how-photo-img absolute inset-0 w-full h-[112%] -top-[6%] object-cover" />
                    </figure>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
