import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

/** "Pick your side." — brand / creator photo cards. Shared by Contact and About. */
export const PickYourSide = ({ revealClassName = "" }: { revealClassName?: string }) => (
  <section className="relative py-24 md:py-32 px-6 md:px-12 bracket-frame border-t border-(--color-border)">
      <div className="max-w-[80rem] mx-auto">
        <div className={`${revealClassName} flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-14`}>
          <div>
            <div className="font-mono text-[11px] tracking-[0.32em] uppercase opacity-50 mb-4">✦ ready when you are</div>
            <h2 className="font-display italic text-[clamp(2.5rem,6vw,5rem)] leading-[0.92] tracking-[-0.03em]">Pick your side.</h2>
          </div>
          <p className="text-[1.05rem] text-(--color-muted-fg) max-w-[30ch]">Skip the inbox entirely. Both doors open today.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {[
            { side: "For brands", title: "Start a campaign.", line: "Brands start free. Brief in minutes, creators in days.", href: "/brief-builder", cta: "Build a brief", img: "/assets/brands/portrait-jamie.webp", tone: "var(--accent)", ink: "#0a0a0a" },
            { side: "For creators", title: "Join the roster.", line: "Always free for creators. Paid within 48h of approval.", href: "/talents/apply", cta: "Apply now", img: "/assets/talents/step-paid.webp", tone: "var(--accent2)", ink: "#fff" },
          ].map((c) => (
            <Link
              key={c.side}
              href={c.href}
              className={`${revealClassName} group relative isolate overflow-hidden rounded-[24px] border-2 border-(--color-fg) min-h-[420px] md:min-h-[480px] flex flex-col justify-end p-7 md:p-9 transition-transform duration-300 hover:-translate-x-1 hover:-translate-y-1`}
              style={{ boxShadow: "8px 8px 0 0 var(--color-fg)", color: "#f5f1ea" }}
            >
              <img src={c.img} alt="" loading="lazy" className="absolute inset-0 -z-10 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
              <div aria-hidden className="absolute inset-0 -z-10" style={{ background: "linear-gradient(to top, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.55) 45%, rgba(10,10,10,0.05) 75%)" }} />
              <span className="absolute top-6 left-6 rounded-full border-2 border-[#0a0a0a] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em]" style={{ background: c.tone, color: c.ink }}>
                {c.side}
              </span>
              <h3 className="font-display italic text-[clamp(2rem,3.6vw,3rem)] leading-[0.95] mb-3">{c.title}</h3>
              <p className="text-[1rem] leading-relaxed opacity-80 max-w-[34ch] mb-7">{c.line}</p>
              <span
                className="self-start inline-flex items-center gap-2 rounded-full border-2 border-[#0a0a0a] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.18em]"
                style={{ background: c.tone, color: c.ink, boxShadow: "3px 3px 0 0 #0a0a0a" }}
              >
                {c.cta}
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
);
