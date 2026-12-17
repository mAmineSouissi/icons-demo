import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RefObject } from "react";

export function marqueeAnimation(marqueeRef: RefObject<HTMLDivElement | null>) {
  const track = marqueeRef.current;
  if (track) {
    const totalW = track.scrollWidth / 2;
    const loop = gsap.to(track, {
      x: -totalW,
      duration: 30,
      ease: "none",
      repeat: -1,
      modifiers: { x: gsap.utils.unitize((x) => parseFloat(x) % totalW) },
    });
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate(self) {
        const v = self.getVelocity();
        const n = gsap.utils.clamp(-1, 1, v / 2400);
        loop.timeScale(
          n < 0 ? -(1 + Math.abs(n) * 2.6) : 1 + Math.abs(n) * 2.6,
        );
        gsap.to(track, {
          skewX: n * 8,
          duration: 0.45,
          ease: "power2.out",
          overwrite: "auto",
        });
      },
    });
  }
}
