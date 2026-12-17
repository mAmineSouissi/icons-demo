import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ease } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const BEATS = [
  { at: 0.05, hour: 0, headline: "You hit record.", sub: "One take. One vibe. That's the whole audition." },
  { at: 0.23, hour: 2, headline: "It's live.", sub: "No portfolio. No gatekeepers. Just post." },
  { at: 0.43, hour: 12, headline: "Brands find you.", sub: "Real briefs. Real rates. Picked for your niche." },
  { at: 0.63, hour: 24, headline: "You ship it.", sub: "Filmed your way. Approved in hours. No notes." },
  { at: 0.83, hour: 48, headline: "Paid.", sub: "That's Icons. Upload to income, 48 hours." },
];

export const VideoStory = () => {
  const pinRef = React.useRef<HTMLDivElement>(null);
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const frameRef = React.useRef<HTMLDivElement>(null);
  const progressRef = React.useRef<HTMLDivElement>(null);
  const counterRef = React.useRef<HTMLSpanElement>(null);
  const textRefs = React.useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const viewport = viewportRef.current;
      const frame = frameRef.current;
      const progress = progressRef.current;
      const counter = counterRef.current;
      if (!viewport || !frame || !progress || !counter) return;

      const master = gsap.timeline({
        scrollTrigger: {
          trigger: viewport,
          start: "top top",
          end: "+=400%",
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            gsap.set(progress, {
              scaleX: p,
              transformOrigin: "left",
            });
            const h = Math.round(p * 48);
            counter.textContent = String(h).padStart(2, "0") + "h";
          },
        },
      });

      // Frame pop-in entrance
      master.fromTo(
        frame,
        { scale: 0.82, opacity: 0, filter: "blur(8px)" },
        {
          scale: 1,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.1,
          ease: ease.cinematic,
        },
        0,
      );

      // Text beats
      BEATS.forEach((beat, i) => {
        const el = textRefs.current[i];
        if (!el) return;

        const next = BEATS[i + 1]?.at ?? 1;
        const fadeOut = next - 0.04;

        master.fromTo(
          el,
          { opacity: 0, y: 24, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.05, ease: ease.out },
          beat.at,
        );

        if (i < BEATS.length - 1) {
          master.to(
            el,
            { opacity: 0, y: -16, duration: 0.05, ease: ease.inOut },
            fadeOut,
          );
        }
      });

      // Frame exit — slight shrink at end
      master.to(
        frame,
        { scale: 0.95, opacity: 0.6, duration: 0.06, ease: ease.inOut },
        0.94,
      );
    },
    { scope: pinRef },
  );

  return (
    <div ref={pinRef}>
      <div
        ref={viewportRef}
        className="relative h-screen w-full overflow-hidden"
        style={{ background: "#050505" }}
      >
        {/* Section eyebrow */}
        <div
          className="absolute top-6 md:top-8 left-1/2 -translate-x-1/2 z-30"
          style={{ color: "rgba(255,255,255,0.22)" }}
        >
          <span className="font-mono text-[11px] tracking-[0.3em] uppercase">
            ✦ the icons timeline
          </span>
        </div>

        {/* Cinema frame — centered floating screen */}
        <div className="absolute inset-0 flex items-center justify-center px-4 md:px-10">
          <div
            ref={frameRef}
            className="relative w-full max-w-6xl overflow-hidden rounded-xl md:rounded-2xl aspect-[4/3] md:aspect-[21/9]"
            style={{
              boxShadow:
                "0 0 100px rgba(245,197,24,0.04), 0 25px 80px rgba(0,0,0,0.7)",
              border: "1px solid rgba(255,255,255,0.06)",
              opacity: 0,
            }}
          >
            {/* Video */}
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                filter: "blur(12px) brightness(0.55) saturate(1.2)",
                // scale hides the blur's soft transparent edges
                transform: "scale(1.1)",
              }}
            >
              <source src="/assets/scroll-story.mp4" type="video/mp4" />
            </video>

            {/* Film grain overlay */}
            <div
              className="absolute inset-0 pointer-events-none z-[5] mix-blend-overlay"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                opacity: 0.04,
              }}
            />

            {/* Vignette */}
            <div
              className="absolute inset-0 pointer-events-none z-[5]"
              style={{
                background:
                  "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.65) 100%)",
              }}
            />

            {/* REC indicator + hour counter */}
            <div
              className="absolute top-3 left-4 md:top-5 md:left-6 z-20 flex items-center gap-2 font-mono text-[10px] md:text-xs tracking-widest uppercase"
              style={{ color: "rgba(255,255,255,0.4)" }}
            >
              <span
                className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full shrink-0 vs-rec"
                style={{
                  background: "#ff3d3d",
                  boxShadow: "0 0 6px #ff3d3d",
                }}
              />
              <span>hour</span>
              <span
                ref={counterRef}
                style={{
                  color: "rgba(255,255,255,0.7)",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                00h
              </span>
            </div>

            {/* Text beats */}
            <div
              className="absolute inset-0 flex items-center justify-center z-20"
              style={{ color: "#ffffff" }}
            >
              {BEATS.map((beat, i) => (
                <div
                  key={i}
                  ref={(el) => {
                    textRefs.current[i] = el;
                  }}
                  className="absolute text-center px-6 max-w-2xl"
                  style={{ opacity: 0 }}
                >
                  <span
                    className="inline-block font-mono text-[10px] md:text-xs tracking-[0.35em] uppercase mb-3 md:mb-4 px-3 py-1 rounded-full"
                    style={{
                      color: "var(--accent, #f5c518)",
                      border: "1px solid rgba(245,197,24,0.25)",
                      background: "rgba(245,197,24,0.06)",
                    }}
                  >
                    hour {beat.hour}
                  </span>
                  <h2
                    className="font-display italic leading-[0.95] tracking-[-0.02em] mb-2 md:mb-3"
                    style={{
                      fontSize: "clamp(1.5rem, 4.5vw, 3.2rem)",
                      textShadow:
                        "0 2px 30px rgba(0,0,0,0.9), 0 4px 60px rgba(0,0,0,0.5)",
                    }}
                  >
                    {beat.headline}
                  </h2>
                  <p
                    className="font-sans text-sm md:text-base tracking-wide"
                    style={{
                      color: "rgba(255,255,255,0.6)",
                      textShadow: "0 2px 20px rgba(0,0,0,0.8)",
                    }}
                  >
                    {beat.sub}
                  </p>
                </div>
              ))}
            </div>

            {/* Progress bar */}
            <div
              className="absolute bottom-0 left-0 right-0 h-[2px] z-20"
              style={{ background: "rgba(255,255,255,0.06)" }}
            >
              <div
                ref={progressRef}
                className="h-full w-full"
                style={{
                  background: "var(--accent, #f5c518)",
                  transform: "scaleX(0)",
                  transformOrigin: "left",
                }}
              />
            </div>
          </div>
        </div>

        {/* Bottom tagline */}
        <div
          className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-30 text-center"
          style={{ color: "rgba(255,255,255,0.18)" }}
        >
          <p className="font-mono text-[11px] tracking-[0.25em] uppercase">
            48 hours · upload to paid
          </p>
        </div>

        <style>{`
          .vs-rec {
            animation: vs-rec-blink 1.5s ease-in-out infinite;
          }
          @keyframes vs-rec-blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.15; }
          }
        `}</style>
      </div>
    </div>
  );
};
