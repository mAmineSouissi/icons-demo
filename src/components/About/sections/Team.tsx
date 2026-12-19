import { ArrowUpRight } from "lucide-react";
import { team } from "../data.about";
import { Sparkle } from "@/components/ui/Sparkle";

interface TeamProps {
  teamGridRef: React.RefObject<HTMLDivElement>;
}

export const Team = ({ teamGridRef }: TeamProps) => {
  return (
    <section
      className="relative py-24 md:py-32 px-6 md:px-12 border-t border-(--color-border) bracket-frame"
    >
      <Sparkle
        size={44}
        fill="var(--accent2)"
        className="absolute top-12 left-[6%] rotate-6 opacity-50 pointer-events-none"
      />

      <div className="max-w-[80rem] mx-auto">
        <div className="font-mono text-[12px] tracking-[0.32em] uppercase mb-4 opacity-50 sec-reveal">
          the team
        </div>
        <h2 className="font-display italic text-[clamp(2rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.03em] mb-14 sec-reveal">
          Operators, builders, creators-turned-founders.
        </h2>

        <div ref={teamGridRef} className="ab-team-grid">
          {team.map(({ name, role, bio, img, cardTone, handle, linkedin }) => {
            const accentColor =
              {
                accent: "var(--accent)",
                pink: "#ff3eb5",
                yellow: "var(--accent4)",
                blue: "var(--accent3)",
              }[cardTone] ?? "var(--accent)";
            return (
              <a
                key={name}
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="team-card sticker will-change-transform overflow-hidden"
                data-tone={cardTone}
                style={{ padding: 0 }}
              >
                {/* Accent top stripe */}
                <div
                  style={{
                    height: "4px",
                    background: accentColor,
                    borderRadius: "var(--radius-lg) var(--radius-lg) 0 0",
                  }}
                />

                <div className="ab-team-card-inner">
                  {/* Photo block */}
                  <div className="team-photo w-full aspect-square rounded-2xl relative overflow-hidden will-change-transform border-2 border-(--color-fg)">
                    <img src={img} alt={name} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                  </div>

                  {/* Name + role */}
                  <div>
                    <h3 className="font-display italic text-[1.6rem] leading-tight mb-1">
                      {name}
                    </h3>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-55">
                      {role}
                    </p>
                  </div>

                  {/* Bio */}
                  <p className="font-sans text-[0.95rem] leading-relaxed opacity-80 flex-1">
                    {bio}
                  </p>

                  {/* Footer — handle + arrow */}
                  <div className="flex items-center justify-between pt-3 border-t border-(--color-border)">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] opacity-40">
                      {handle}
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.15em]"
                      style={{ opacity: 0.8 }}
                    >
                      LinkedIn
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
