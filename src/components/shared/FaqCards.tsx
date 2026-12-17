import { useState } from "react";
import { Plus } from "lucide-react";

/** Accordion of sticker cards, first one open. Shared by Contact and Pricing. */
export const FaqCards = ({
  items,
  idPrefix = "faq",
  revealClassName = "",
}: {
  items: { q: string; a: string }[];
  idPrefix?: string;
  revealClassName?: string;
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  return (
    <ul className="flex flex-col gap-4">
      {items.map((f, i) => {
        const open = openFaq === i;
        return (
          <li
            key={f.q}
            className={`${revealClassName} rounded-[18px] border-2 border-(--color-fg) transition-[background-color,box-shadow,transform] duration-300`}
            style={{
              background: open ? "var(--color-accent)" : "var(--color-panel)",
              color: open ? "#0a0a0a" : undefined,
              boxShadow: open ? "7px 7px 0 0 var(--color-fg)" : "3px 3px 0 0 var(--color-fg)",
              transform: open ? "translate(-2px,-2px)" : undefined,
            }}
          >
            <h3>
              <button
                id={`${idPrefix}-q-${i}`}
                aria-expanded={open}
                aria-controls={`${idPrefix}-a-${i}`}
                onClick={() => setOpenFaq(open ? null : i)}
                className="w-full flex items-center gap-4 md:gap-6 p-5 md:p-6 text-left cursor-pointer"
              >
                <span className="font-mono text-[11px] tracking-[0.2em] opacity-55 shrink-0 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 font-display italic text-[clamp(1.1rem,1.7vw,1.4rem)] leading-snug">{f.q}</span>
                <span
                  aria-hidden
                  className="w-9 h-9 shrink-0 rounded-full border-2 flex items-center justify-center transition-transform duration-300"
                  style={{
                    borderColor: open ? "#0a0a0a" : "var(--color-fg)",
                    background: open ? "#0a0a0a" : "transparent",
                    color: open ? "var(--color-accent)" : undefined,
                    transform: open ? "rotate(45deg)" : "none",
                  }}
                >
                  <Plus className="w-4 h-4" />
                </span>
              </button>
            </h3>
            {/* grid-rows 0fr→1fr animates to the real content height */}
            <div
              id={`${idPrefix}-a-${i}`}
              role="region"
              aria-labelledby={`${idPrefix}-q-${i}`}
              className="grid transition-[grid-template-rows] duration-300 ease-out"
              style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p className="px-5 md:px-6 md:pl-[4.6rem] pb-6 font-sans text-[1rem] leading-relaxed opacity-80">{f.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
};
