import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEntrance } from "@/hooks/animations";
import { dur, ease } from "@/lib/motion";

export const BrandsValueSection = () => {
  const ref = React.useRef<HTMLElement>(null);

  useEntrance({
    scope: ref,
    selector: ".bvs-headline",
    y: 40,
    duration: dur.base,
    ease: ease.cinematic,
    scrollTrigger: { start: "top 80%", once: true },
  });

  useEntrance({
    scope: ref,
    selector: ".bvs-body",
    y: 24,
    duration: dur.base + 0.1,
    ease: ease.out,
    scrollTrigger: { start: "top 72%", once: true },
  });

  useEntrance({
    scope: ref,
    selector: ".bvs-cta",
    y: 20,
    clipPath: "inset(100% 0 0 0)",
    duration: dur.slow,
    ease: ease.cinematic,
    scrollTrigger: { start: "top 65%", once: true },
  });

  return (
    <section
      ref={ref}
      className="relative py-32 px-6 md:px-12 overflow-hidden"
      style={{ background: "var(--panel-2)" }}
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="bvs-headline font-display italic text-[clamp(2.5rem,7vw,6rem)] leading-[0.92] tracking-[-0.03em] mb-8">
          Content that converts costs less than you think.
        </h2>

        <p className="bvs-body font-sans text-lg md:text-xl leading-relaxed max-w-2xl mb-12 opacity-80">
          Icons creators shoot on their own terms, in spaces their audiences
          already trust. No studio overhead, no agency revision spiral.
          Brief on Monday, content live by Wednesday.
        </p>

        <div className="bvs-cta flex flex-wrap gap-4">
          <Link href="/brands" className="btn-primary">
            Post a brief
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link href="/talents" className="btn-ghost">
            Browse creators
          </Link>
        </div>
      </div>
    </section>
  );
};
