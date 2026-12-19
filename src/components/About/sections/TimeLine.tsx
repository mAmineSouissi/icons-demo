import { milestones } from "../data.about";

interface TimelineProps {
  timelineRef: React.RefObject<HTMLDivElement>;
}

export const Timeline = ({ timelineRef }: TimelineProps) => {
  return (
    <section
      className="px-6 md:px-12 py-24 border-t border-(--color-border) bracket-frame"
      style={{ background: "var(--color-bg)" }}
    >
      <div className="max-w-[80rem] mx-auto" ref={timelineRef}>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <div className="font-mono text-[12px] tracking-[0.32em] uppercase mb-4 opacity-50 sec-reveal">
              our story
            </div>
            <h2 className="font-display italic text-[clamp(2rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.03em] sec-reveal">
              Built one milestone at a time.
            </h2>
          </div>
          <p className="sec-reveal font-mono text-[12px] tracking-wide text-(--color-muted-fg) max-w-[20rem] leading-relaxed">
            Four years, four turning points. No agency in any of them.
          </p>
        </div>

        <div className="tl-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pb-2 pr-2">
          {milestones.map(({ year, title, event, img }, i) => (
            <article
              key={year}
              className={`tl-card group relative aspect-[3/4] rounded-3xl overflow-hidden border-2 border-(--color-fg) ${i % 2 ? "lg:translate-y-10" : ""}`}
              style={{ boxShadow: "6px 6px 0 0 var(--color-fg)", background: "#0a0a0a" }}
            >
              <img
                src={img}
                alt=""
                loading="lazy"
                className="tl-card-img absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
              {/* scrim keeps the copy readable on any photo */}
              <div
                aria-hidden
                className="absolute inset-0 pointer-events-none"
                style={{ background: "linear-gradient(to top, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.55) 42%, rgba(10,10,10,0.05) 70%)" }}
              />

              <span
                className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-[0.28em] px-3 py-1 rounded-full"
                style={{ background: "var(--color-accent)", color: "#0a0a0a" }}
              >
                Chapter {String(i + 1).padStart(2, "0")}
              </span>

              <div className="tl-card-copy absolute inset-x-0 bottom-0 p-6 flex flex-col gap-2.5" style={{ color: "#f5f1ea" }}>
                <span className="font-display italic leading-none text-[clamp(2.75rem,4.5vw,4rem)]">{year}</span>
                <h3 className="font-display italic text-[1.25rem] leading-tight">{title}</h3>
                <p className="font-sans text-[14px] leading-relaxed" style={{ color: "rgba(245,241,234,0.78)" }}>
                  {event}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
