import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Sparkle } from "@/components/ui/Sparkle";

export const ScrollSparkle = () => {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.to(ref.current, {
      rotate: 360,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.3,
      },
    });

    const sections = gsap.utils.toArray<HTMLElement>("section");
    sections.forEach((section) => {
      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 60%",
          end: "top 40%",
          scrub: true,
        },
      })
        .to(ref.current, { scale: 1.5, opacity: 0.4, duration: 0.5 })
        .to(ref.current, { scale: 1, opacity: 1, duration: 0.5 });
    });
  });

  return (
    <div
      ref={ref}
      className="scroll-sparkle-wrap fixed right-5 top-1/2 -translate-y-1/2 z-50 pointer-events-none"
      style={{ willChange: "transform" }}
    >
      <style>{`
        .scroll-sparkle-wrap { display: none; }
        @media (min-width: 768px) { .scroll-sparkle-wrap { display: block; right: 2rem; } }
      `}</style>
      <Sparkle size={44} fill="var(--accent4)" strokeWidth={4} />
    </div>
  );
};
