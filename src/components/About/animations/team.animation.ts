import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { dur, ease } from "@/lib/motion";
import { RefObject } from "react";

// Reveal only: the old cursor-follow tween fought this one over `y` and left cards stuck at uneven heights.
// Hover lift comes from the .sticker CSS.
export function teamAnimation(teamGridRef: RefObject<HTMLDivElement | null>) {
  const cards = teamGridRef.current?.querySelectorAll<HTMLElement>(".team-card");
  if (!cards?.length) return;

  ScrollTrigger.batch(Array.from(cards), {
    start: "top 88%",
    onEnter: (els) => {
      gsap.fromTo(
        els,
        { yPercent: 25, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: dur.slow, ease: ease.cinematic, stagger: 0.1, clearProps: "transform,opacity" },
      );
      gsap.fromTo(
        els.map((el) => el.querySelector(".team-photo")).filter(Boolean),
        { clipPath: "circle(0% at 50% 50%)" },
        { clipPath: "circle(75% at 50% 50%)", duration: dur.epic, ease: ease.cinematic, stagger: 0.1, delay: 0.2 },
      );
    },
  });
}
