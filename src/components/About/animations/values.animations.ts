import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { dur, ease } from "@/lib/motion";

export function valuesAnimation() {
  ScrollTrigger.batch(
    ".val-card",
    {
      start: "top 85%",
      onEnter(elements) {
        gsap.fromTo(
          elements,
          {
            opacity: 0,
            y: 40,
          },
          {
            opacity: 1,
            y: 0,
            duration: dur.slow,
            ease: ease.cinematic,
            stagger: 0.12,
            overwrite: "auto",
          },
        );
      },
    },
  );
}
