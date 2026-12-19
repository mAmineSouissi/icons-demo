import { cn } from "@/lib/utils";
import { manifestoLines } from "../data.about";

interface PinnedManifestoProps {
  className?: string;
  manifestoRef: React.RefObject<HTMLElement>;
}

export const PinnedManifesto = ({ className, manifestoRef }: PinnedManifestoProps) => {
  return (
    <section
      ref={manifestoRef}
      className={cn(
        "relative h-screen flex items-center px-6 md:px-12 border-t border-(--color-border) overflow-hidden bracket-frame",
        className,
      )}
      style={{ background: "var(--color-bg)" }}
    >
      <div
        className="mn-glow absolute -top-1/4 -right-1/4 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--color-accent) 0%, transparent 60%)", opacity: 0.12 }}
      />
      <div className="max-w-[80rem] mx-auto w-full grid grid-cols-12 gap-8 lg:gap-12 items-center relative">
        {/* Where it started: founding polaroid + note */}
        <aside className="mn-note hidden md:flex col-span-4 lg:col-span-3 flex-col gap-5 self-center">
          <figure
            className="-rotate-3 rounded-2xl border-2 border-(--color-fg) p-2 pb-4 bg-(--color-panel)"
            style={{ boxShadow: "6px 6px 0 0 var(--color-fg)" }}
          >
            <img src="/assets/about/tl-2022.webp" alt="The Icons founding team in Dubai, 2022" className="w-full aspect-[4/3] object-cover rounded-xl" />
            <figcaption className="mt-3 px-1 font-mono text-[10px] uppercase tracking-[0.22em] opacity-60">Dubai · 2022</figcaption>
          </figure>
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] opacity-55">The manifesto</p>
          <p className="text-[0.95rem] leading-relaxed text-(--color-muted-fg) -mt-3">First written on a napkin in Dubai, 2022.</p>
        </aside>

        <div className="col-span-12 md:col-span-8 lg:col-span-9">
          <p className="md:hidden font-mono text-[11px] uppercase tracking-[0.28em] opacity-55 mb-6">The manifesto</p>
          <h2 className="font-display italic leading-[1.02] tracking-tight" style={{ fontSize: "clamp(2rem,4.6vw,4.6rem)" }}>
            {manifestoLines.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.04em]">
                <span className="mn-line inline-block">
                  {line.split(" ").map((w, j, all) => {
                    const accent = w.startsWith("*");
                    return (
                      <span key={j} className={accent ? "text-(--color-accent)" : undefined}>
                        {accent ? w.slice(1) : w}
                        {j < all.length - 1 ? " " : ""}
                      </span>
                    );
                  })}
                </span>
              </span>
            ))}
          </h2>
          <p className="mn-lede mt-8 pt-6 border-t-2 border-(--color-fg) text-[clamp(1.05rem,1.5vw,1.3rem)] leading-relaxed text-(--color-muted-fg) max-w-[44ch]">
            Creators built the modern internet. We built Icons so they keep what they earn.
          </p>
        </div>
      </div>
    </section>
  );
};
