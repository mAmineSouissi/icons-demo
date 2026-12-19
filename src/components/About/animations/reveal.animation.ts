import gsap from "gsap";
import { dur, ease } from "@/lib/motion";

export function revealAnimation() {
  gsap.utils.toArray<HTMLElement>(".sec-reveal").forEach((el) => {
    gsap.from(el, {
      y: 28,
      opacity: 0,
      duration: dur.slow,
      ease: ease.out,
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
        toggleActions: "play none none reverse",
      },
    });
  });
}
