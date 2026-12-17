const beats = [
  { kicker: "2022", line: "Three people. One napkin." },
  { kicker: "today", line: "10K creators. $12M paid out." },
  { kicker: "always", line: "0% taken from talent." },
];

/* Pinned film: the video grows from a card to full-bleed while the beats swap (see film.animation.ts) */
export const FilmReel = () => (
  <section className="ab-film relative h-screen overflow-hidden" style={{ background: "var(--color-bg)" }}>
    <div
      className="ab-film-frame absolute inset-0 overflow-hidden"
      style={{ clipPath: "inset(14% 18% 14% 18% round 32px)", background: "#0a0a0a" }}
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/assets/about/tl-2022.webp"
        className="ab-film-video absolute inset-0 w-full h-full object-cover"
        style={{ transform: "scale(1.15)" }}
      >
        <source src="/assets/about/film.mp4" type="video/mp4" />
      </video>
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(to top, rgba(10,10,10,0.75) 0%, rgba(10,10,10,0.15) 50%, rgba(10,10,10,0.35) 100%)" }}
      />
    </div>

    <div className="absolute inset-0 flex items-end px-6 md:px-14 pb-16 md:pb-20 pointer-events-none" style={{ color: "#f5f1ea" }}>
      <div className="relative w-full max-w-7xl mx-auto min-h-[10rem]">
        {beats.map((b) => (
          <div key={b.kicker} className="ab-film-beat absolute left-0 bottom-0 opacity-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.32em] opacity-70 mb-3">✦ {b.kicker}</p>
            <p className="font-display italic leading-[0.92] tracking-[-0.03em]" style={{ fontSize: "clamp(2.5rem,7vw,6.5rem)" }}>
              {b.line}
            </p>
          </div>
        ))}
      </div>
    </div>

    <div className="ab-film-progress absolute left-0 bottom-0 h-1 w-full origin-left" style={{ background: "var(--color-accent)", transform: "scaleX(0)" }} />
  </section>
);
