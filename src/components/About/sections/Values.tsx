import { Sparkle } from "@/components/ui/Sparkle";
import { values } from "../data.about";

export const Values = () => {
  return (
    <section className="relative py-24 md:py-32 px-6 md:px-12 bracket-frame border-t border-(--color-border)">
      <Sparkle size={38} fill="var(--accent3)" className="absolute top-12 right-[6%] -rotate-12 opacity-60 pointer-events-none" />

      <div className="max-w-[80rem] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <div className="font-mono text-[12px] tracking-[0.32em] uppercase mb-4 opacity-50 sec-reveal">what we stand for</div>
            <h2 className="font-display italic text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.03em] max-w-[16ch] sec-reveal">
              Four things we won&apos;t compromise on.
            </h2>
          </div>
          <p className="sec-reveal text-[1.05rem] leading-relaxed text-(--color-muted-fg) max-w-[32ch]">
            Not a poster on the wall. Rules we hold ourselves to on every campaign.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 pb-3 pr-3">
          {values.map(({ num, title, body, tone }) => (
            <article key={num} className="val-card sticker relative overflow-hidden flex flex-col justify-between gap-10 p-8 md:p-10 min-h-[280px]" data-tone={tone}>
              <span aria-hidden className="absolute -top-6 right-4 font-display italic leading-none opacity-15 select-none text-[clamp(7rem,12vw,10rem)]">
                {num}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] opacity-70">Rule {num}</span>
              <div className="relative">
                <h3 className="font-display italic text-[clamp(1.75rem,3vw,2.6rem)] leading-[1] mb-4 max-w-[16ch]">{title}</h3>
                <p className="text-[1.05rem] leading-relaxed opacity-85 max-w-[44ch]">{body.replace(/^—\s*/, "")}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
