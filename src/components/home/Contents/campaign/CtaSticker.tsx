import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Sparkle } from "@/components/ui/Sparkle";
import { useEntrance } from "@/hooks/animations";
import { dur, ease } from "@/lib/motion";

export const CtaSticker = () => {
  const ref = React.useRef<HTMLElement>(null);

  useEntrance({
    scope: ref,
    selector: ".cta-card",
    y: 50,
    scale: 0.92,
    duration: dur.slow,
    ease: "back.out(1.6)",
    scrollTrigger: { start: "top 80%" },
  });

  useEntrance({
    scope: ref,
    selector: ".cta-sparkle",
    scale: 0,
    rotate: -90,
    duration: dur.base,
    ease: "back.out(2)",
    stagger: 0.1,
    scrollTrigger: { start: "top 75%" },
  });

  return (
    <section
      ref={ref}
      className="relative py-16 md:py-24 px-4 md:px-12 overflow-hidden"
      style={{ background: "var(--accent)", color: "var(--color-fg)" }}
    >
      <Sparkle
        size={56}
        fill="var(--accent4)"
        className="cta-sparkle absolute top-12 left-[8%] -rotate-12 pointer-events-none"
      />
      <Sparkle
        size={44}
        fill="var(--accent2)"
        className="cta-sparkle absolute bottom-16 right-[10%] rotate-12 pointer-events-none"
      />

      <div className="max-w-3xl mx-auto text-center">
        <div
          className="cta-card sticker p-6 md:p-16 flex flex-col items-center gap-5 md:gap-6"
          data-tone="ink"
        >
          <h2 className="font-display italic text-[clamp(2.5rem,8vw,5.5rem)] leading-[0.9] tracking-[-0.03em]">
            Your next creator is already here.
          </h2>

          <p className="font-script text-xl md:text-2xl opacity-80">
            Free to join. 60 seconds to apply. No credit card.
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-3 md:gap-4">
            <Link href="/talents" className="btn-primary">
              Join as talent
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/brands"
              className="btn-ghost"
              style={{
                background: "transparent",
                color: "var(--color-bg)",
                borderColor: "var(--color-bg)",
              }}
            >
              Post a brief
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
