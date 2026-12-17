import gsap from "gsap";
import { ease } from "@/lib/motion";

export function filmAnimation() {
  const section = document.querySelector<HTMLElement>(".ab-film");
  if (!section) return;
  const beats = gsap.utils.toArray<HTMLElement>(".ab-film-beat", section);

  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const tl = gsap.timeline({
      defaults: { ease: ease.scrub },
      scrollTrigger: { trigger: section, start: "top top", end: "+=300%", pin: true, scrub: 0.6 },
    });

    // explicit from: the browser collapses the inline inset() shorthand, which made GSAP tween the edges unevenly
    tl.fromTo(
      ".ab-film-frame",
      { clipPath: "inset(14% 18% 14% 18% round 32px)" },
      { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1 },
      0,
    )
      .to(".ab-film-video", { scale: 1, duration: 1 }, 0)
      .to(".ab-film-progress", { scaleX: 1, duration: 4 }, 0);

    // each beat fades up, holds, then hands over to the next
    beats.forEach((beat, i) => {
      const at = 0.8 + i * 1.1;
      tl.fromTo(beat, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.4 }, at);
      if (i < beats.length - 1) tl.to(beat, { opacity: 0, y: -40, duration: 0.3 }, at + 0.8);
    });
  });

  // reduced motion: full-bleed film, last beat visible, no pin
  mm.add("(prefers-reduced-motion: reduce)", () => {
    gsap.set(".ab-film-frame", { clipPath: "inset(0% 0% 0% 0% round 0px)" });
    gsap.set(".ab-film-video", { scale: 1 });
    gsap.set(beats[beats.length - 1], { opacity: 1 });
  });
}
