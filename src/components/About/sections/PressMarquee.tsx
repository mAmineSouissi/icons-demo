import { pressLogos } from "../data.about";

interface PressMarqueeProps {
  marqueeRef: React.RefObject<HTMLDivElement>;
}

export const PressMarquee = ({ marqueeRef }: PressMarqueeProps) => {
  return (
    <section
      className="py-20 border-t border-(--color-border) overflow-hidden relative"
      style={{ background: "var(--color-bg)" }}
    >
      <div className="text-center mb-10">
        <p className="font-mono text-[12px] tracking-[0.32em] uppercase opacity-50 sec-reveal">
          as seen in
        </p>
      </div>
      <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-linear-to-r from-(--color-bg) to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-linear-to-l from-(--color-bg) to-transparent pointer-events-none" />
      <div
        ref={marqueeRef}
        className="flex items-center gap-12 whitespace-nowrap w-max will-change-transform"
      >
        {[...pressLogos, ...pressLogos, ...pressLogos].map((p, i) => (
          <span key={i} className="flex items-center gap-12">
            {i % 3 === 0 ? (
              <span
                className="sticker px-5 py-2 font-mono text-[0.75rem] uppercase tracking-[0.28em]"
                data-tone="cream"
              >
                {p}
              </span>
            ) : (
              <span
                className="font-display italic text-[2.25rem] md:text-[3rem] tracking-tight"
                style={{
                  color: "color-mix(in srgb, var(--color-fg) 35%, transparent)",
                }}
              >
                {p}
              </span>
            )}
          </span>
        ))}
      </div>
    </section>
  );
};
