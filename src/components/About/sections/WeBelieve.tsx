import { ArrowUpRight } from "lucide-react";
import { beliefs } from "../data.about";

export const WeBelieve = () => {
  return (
    <section className="border-t border-(--color-border) bracket-frame py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-[80rem] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <div>
            <div className="font-mono text-[12px] tracking-[0.32em] uppercase mb-4 opacity-50 sec-reveal">our convictions</div>
            <h2 className="font-display italic text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.03em] sec-reveal">
              Five things we&apos;d
              <br />
              stake the company on.
            </h2>
          </div>
          <p className="sec-reveal text-[1.05rem] leading-relaxed text-(--color-muted-fg) max-w-[30ch]">
            Decisions we make every day, not slogans.
          </p>
        </div>

        <div className="ab-beliefs-list flex flex-col gap-3">
          {beliefs.map(({ num, claim, contrast }) => (
            <div
              key={num}
              className="ab-belief-row group relative rounded-[18px] border-2 border-(--color-fg) bg-(--color-panel) overflow-hidden transition-[transform,box-shadow] duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--color-fg)]"
            >
              {/* Hover fill sweeps in from the left */}
              <div aria-hidden className="absolute inset-0 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out bg-(--color-accent)" />

              <div className="relative flex items-center gap-5 md:gap-10 px-5 md:px-8 py-6 md:py-8 group-hover:text-[#0a0a0a] transition-colors duration-300">
                <span className="font-display italic text-[clamp(1.25rem,2vw,1.75rem)] tabular-nums opacity-40 w-10 shrink-0">{num}</span>
                <div className="flex-1 min-w-0 flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 md:gap-10">
                  <h3 className="font-display italic text-[clamp(1.5rem,3.2vw,2.75rem)] leading-none">{claim}</h3>
                  <p className="text-[1rem] leading-relaxed text-(--color-muted-fg) group-hover:text-[#0a0a0a]/75 md:text-right max-w-[30ch] transition-colors duration-300">{contrast}</p>
                </div>
                <ArrowUpRight className="hidden md:block w-6 h-6 shrink-0 opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
