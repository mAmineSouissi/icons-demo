import React, { useRef, useCallback, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const ARGUMENTS = [
  "Gen-Z skips every ad that feels like an ad.",
  "Your next customers trust creators, not campaigns.",
  "Icons talent lives inside the communities you want to reach.",
  "No set. No script. No agency markup. Just real people.",
];

export const WhyGenZ = () => {
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!pinRef.current || !stageRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.utils.toArray<HTMLElement>(".why-arg").forEach((el) => {
          el.style.opacity = "1";
        });
        return;
      }

      const lines = gsap.utils.toArray<HTMLElement>(".why-arg");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top top",
          end: `+=${window.innerHeight * 3}`,
          pin: true,
          scrub: 0.6,
        },
      });

      const slotSize = 1 / lines.length;
      const enterDur = slotSize * 0.15;
      const exitDur = slotSize * 0.15;
      const gap = slotSize * 0.06;

      lines.forEach((line, i) => {
        const slotStart = i * slotSize;
        const enterAt = slotStart + (i === 0 ? 0 : gap);
        const exitAt = slotStart + slotSize - exitDur - gap;

        tl.fromTo(
          line,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: enterDur, ease: "power2.out" },
          enterAt,
        );

        if (i < lines.length - 1) {
          tl.fromTo(
            line,
            { opacity: 1, y: 0 },
            { opacity: 0, y: -30, duration: exitDur, ease: "power2.in" },
            exitAt,
          );
        }
      });
    },
    { scope: pinRef },
  );

  return (
    <div ref={pinRef}>
      <section
        ref={stageRef}
        className="relative min-h-screen flex items-center justify-center px-5 md:px-12 overflow-hidden"
        // accent stays light in both themes, so text stays ink
        style={{ background: "var(--accent)", color: "#0a0a0a" }}
      >
        <h2 className="sr-only">Why Gen-Z talent?</h2>
        <div className="max-w-4xl mx-auto text-center relative">
          {ARGUMENTS.map((line, i) => (
            <p
              key={i}
              className="why-arg absolute inset-0 flex items-center justify-center font-display italic text-[clamp(2rem,5.5vw,4.5rem)] leading-[1.05] tracking-[-0.02em]"
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              {line}
            </p>
          ))}
          {/* Invisible spacer so the container has height */}
          <p
            className="font-display italic text-[clamp(2rem,5.5vw,4.5rem)] leading-[1.05] tracking-[-0.02em] invisible"
            aria-hidden
          >
            {ARGUMENTS[2]}
          </p>
        </div>
      </section>
    </div>
  );
};
