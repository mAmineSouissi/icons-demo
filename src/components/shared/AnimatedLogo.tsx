"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { StarMark } from "@/components/shared/IconsLogo";
import { dur, ease, stagger } from "@/lib/motion";

gsap.registerPlugin(useGSAP);

const RING = "say hi ✦ say hi ✦ say hi ✦ say hi ✦ ";

/**
 * Big animated IC★NS lockup: letters rise in, the star spins in and keeps
 * floating with a "say hi" ring orbiting it.
 * Click the star for an extra spin.
 */
export function AnimatedLogo({ size = 180, className }: { size?: number; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ delay: 0.25 })
          .from(".al-letter", { yPercent: 110, rotate: 8, duration: dur.slow, ease: ease.out, stagger: stagger.normal })
          .from(".al-star", { scale: 0, rotate: -200, duration: dur.epic, ease: ease.spring }, "-=0.55")
          .from(".al-ring", { opacity: 0, scale: 0.7, duration: dur.base, ease: ease.out }, "-=1");

        gsap.to(".al-ring", { rotate: -360, duration: 28, ease: "none", repeat: -1 });
        gsap.to(".al-star", { y: -size * 0.05, duration: 2.2, ease: "sine.inOut", yoyo: true, repeat: -1 });

      });
    },
    { scope: root },
  );

  const burst = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.to(e.currentTarget.firstElementChild, { rotate: "+=360", duration: dur.epic, ease: ease.cinematic });
  };

  const letter = (ch: string) => (
    <span className="inline-block overflow-y-clip pb-[0.08em]">
      <span className="al-letter inline-block">{ch}</span>
    </span>
  );

  return (
    <div className={className}>
      <div
        ref={root}
        aria-label="ICONS"
        role="img"
        className="inline-flex items-center select-none"
        style={{
          fontFamily: '"Bricolage Grotesque", "Archivo Black", system-ui, sans-serif',
          fontWeight: 800,
          fontStyle: "italic",
          fontSize: size,
          lineHeight: 0.9,
          letterSpacing: "-0.04em",
        }}
      >
        {letter("I")}
        {letter("C")}
        <span className="al-star relative inline-flex items-center justify-center mx-[0.2em]" style={{ width: size * 0.95, height: size * 0.95 }}>
          <svg aria-hidden viewBox="0 0 200 200" className="al-ring absolute pointer-events-none" style={{ width: size * 1.2, height: size * 1.2 }}>
            <defs>
              <path id="al-ring-path" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
            </defs>
            <text style={{ fontFamily: "var(--font-mono)", fontSize: 15, letterSpacing: "0.22em", fontStyle: "normal", fontWeight: 600, textTransform: "uppercase" }} fill="currentColor">
              <textPath href="#al-ring-path">{RING}</textPath>
            </text>
          </svg>
          <button
            type="button"
            onClick={burst}
            aria-label="Spin the star"
            className="relative cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <div>
              <StarMark size={size * 0.9} />
            </div>
          </button>
        </span>
        {letter("N")}
        {letter("S")}
      </div>
    </div>
  );
}

export default AnimatedLogo;
