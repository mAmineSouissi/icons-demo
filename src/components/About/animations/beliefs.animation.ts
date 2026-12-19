import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { dur, ease } from "@/lib/motion";

export function beliefsAnimation() {
  gsap.utils.toArray<HTMLElement>(".ab-belief-row").forEach((el, i) => {
    gsap.fromTo(
      el,
      { clipPath: "inset(0 0 100% 0)", y: 16 },
      {
        clipPath: "inset(0 0 0% 0)",
        y: 0,
        duration: dur.base,
        ease: ease.out,
        delay: i * 0.09,
        clearProps: "clipPath", // the clip would also cut off the row's hover shadow
        scrollTrigger: {
          trigger: ".ab-beliefs-list",
          start: "top 85%",
          toggleActions: "play none none none",
          once: true,
        },
      },
    );
  });
}
