import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RefObject } from "react";

export function manifestoAnimation(
  manifestoRef: RefObject<HTMLElement | null>,
) {
  if (!manifestoRef.current) return;

  // Pin and reveal are separate so the lines start rising as the section scrolls in,
  // instead of leaving a blank screen until it hits the top.
  ScrollTrigger.create({
    trigger: manifestoRef.current,
    start: "top top",
    end: "+=80%",
    pin: true,
    pinSpacing: true,
    anticipatePin: 1,
  });

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: manifestoRef.current,
      start: "top 75%",
      end: "top -60%",
      scrub: 0.8,
    },
  });

  tl.fromTo(
    ".mn-glow",
    { scale: 0.7, opacity: 0.04 },
    { scale: 1.4, opacity: 0.12, duration: 1 },
    0,
  )
    .from(
      ".mn-line",
      {
        yPercent: 110,
        rotate: 3,
        transformOrigin: "left bottom",
        stagger: 0.55,
        duration: 0.8,
      },
      0.05,
    )
    .from(".mn-lede", { y: 28, opacity: 0, duration: 0.6 }, ">-0.2")
    .from(".mn-note", { xPercent: -25, opacity: 0, duration: 0.8 }, 0.2);
}
