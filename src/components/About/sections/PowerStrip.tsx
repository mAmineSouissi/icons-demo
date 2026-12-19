import { powerStrip } from "../data.about";

// One highlighted card (the 0% promise); the rest sit on cream so the numbers lead.
const TONES = ["cream", "cream", "cream", "cream", "accent"];

export const PowerStrip = () => {
  return (
    <section className="px-6 md:px-12 py-16 md:py-20 border-t border-(--color-border)">
      <div className="max-w-[80rem] mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">
        {powerStrip.map(({ value, label, sub }, i) => (
          <div
            key={label}
            className={`ab-ps-cell sticker flex flex-col justify-between gap-6 p-5 md:p-6 min-h-[170px] ${i === powerStrip.length - 1 ? "col-span-2 md:col-span-1" : ""}`}
            data-tone={TONES[i]}
          >
            <span className="font-display italic leading-none tabular-nums text-[clamp(2rem,3.2vw,3rem)]">{value}</span>
            <span>
              <span className="block text-[0.95rem] font-medium leading-snug">{label}</span>
              <span className="block mt-1 font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">{sub}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
