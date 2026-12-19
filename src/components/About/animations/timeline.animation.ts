import gsap from "gsap";
import { RefObject } from "react";
import { dur, ease, stagger } from "@/lib/motion";

export function timelineAnimation(
  timelineRef: RefObject<HTMLDivElement | null>,
) {
  const grid = timelineRef.current?.querySelector<HTMLElement>(".tl-grid");
  if (!grid) return;
  const cards = gsap.utils.toArray<HTMLElement>(".tl-card", grid);

  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // cards rise in one after another, photo settles from a slight zoom, copy follows
    const tl = gsap.timeline({
      scrollTrigger: { trigger: grid, start: "top 80%", toggleActions: "play none none reverse" },
    });
    tl.fromTo(
      cards,
      { yPercent: 18, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: dur.slow, ease: ease.cinematic, stagger: stagger.cards },
    )
      .fromTo(
        cards.map((c) => c.querySelector(".tl-card-img")),
        { scale: 1.25 },
        { scale: 1, duration: dur.epic, ease: ease.cinematic, stagger: stagger.cards, clearProps: "transform" },
        0,
      )
      .fromTo(
        cards.map((c) => c.querySelector(".tl-card-copy")),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: dur.base, ease: ease.out, stagger: stagger.cards },
        0.3,
      );
  });
}
