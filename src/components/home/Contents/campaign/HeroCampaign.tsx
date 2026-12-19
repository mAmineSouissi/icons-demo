import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Sparkle } from "@/components/ui/Sparkle";
import { useTimelineEntrance } from "@/hooks/animations";

interface HeroCampaignProps {
  ready?: boolean;
}

export const HeroCampaign = ({ ready = true }: HeroCampaignProps) => {
  const parallaxRef = useRef<HTMLElement>(null);

  const { ref } = useTimelineEntrance<HTMLElement>(
    ({ tl }) => {
      const heroEls =
        ".hero-card, .hero-letter, .hero-star, .hero-star-glow, .hero-script, .hero-cta, .hero-floater";
      gsap.set(heroEls, { opacity: 0 });

      tl.fromTo(
          ".hero-card",
          { opacity: 0, scale: 0.9, rotate: -3, y: 40 },
          { opacity: 1, scale: 1, rotate: 0, y: 0, duration: 0.9, ease: "back.out(1.7)" },
        )
        .fromTo(
          ".hero-letter",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.55, ease: "back.out(2)", stagger: 0.06 },
          "-=0.5",
        )
        .fromTo(
          ".hero-star",
          { opacity: 0, scale: 0, rotate: -180 },
          { opacity: 1, scale: 1, rotate: 0, duration: 0.7, ease: "back.out(2)" },
          "-=0.35",
        )
        .fromTo(
          ".hero-star-glow",
          { opacity: 0, scale: 0.3 },
          { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" },
          "-=0.5",
        )
        .fromTo(
          ".hero-script",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
          "-=0.3",
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", stagger: 0.08 },
          "-=0.2",
        )
        .fromTo(
          ".hero-floater",
          { opacity: 0, scale: 0, rotate: -90 },
          { opacity: 1, scale: 1, rotate: 0, duration: 0.6, ease: "back.out(2)", stagger: 0.1 },
          "-=0.8",
        );

      // Post-entrance: star spin + pulse
      tl.add(() => {
        gsap.to(".hero-star-spin", { rotate: 360, duration: 14, ease: "none", repeat: -1 });
        gsap.to(".hero-star", { scale: 1.08, duration: 1.6, ease: "sine.inOut", repeat: -1, yoyo: true });
        gsap.to(".hero-star-glow", { scale: 1.25, opacity: 0.6, duration: 2.2, ease: "sine.inOut", repeat: -1, yoyo: true });
      }, ">-0.1");
    },
    { ready, dependencies: [] },
  );

  // Parallax: floaters move at different scroll rates for depth
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.utils.toArray<HTMLElement>(".hero-floater").forEach((el, i) => {
        const speed = [-80, -50, -120, -60][i] ?? -70;
        gsap.to(el, {
          y: speed,
          ease: "none",
          scrollTrigger: {
            trigger: parallaxRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.4,
          },
        });
      });
    },
    { scope: parallaxRef },
  );

  return (
    <section
      ref={(el) => {
        // Share ref between timeline entrance and parallax
        (ref as React.MutableRefObject<HTMLElement | null>).current = el;
        (parallaxRef as React.MutableRefObject<HTMLElement | null>).current = el;
      }}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-28 overflow-hidden bracket-frame"
      // light text over the video in both themes
      data-theme="dark"
      style={{ color: "var(--fg)" }}
    >
      {/* AI-generated hero video background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          style={{ filter: "brightness(0.5)" }}
          poster="/story-hero.webp"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
      </div>
      {/* Parallax floater sparkles — hidden on mobile, visible on md+ */}
      <style>{`
        .hero-floater { display: none; }
        @media (min-width: 768px) { .hero-floater { display: block; } }
        .hero-star-box { width: 64px; height: 64px; margin: 0 2px; transform: translateY(-4px); }
        @media (min-width: 768px) { .hero-star-box { width: 120px; height: 120px; margin: 0 4px; transform: translateY(-8px); } }
        .hero-star-box svg { width: 100% !important; height: 100% !important; }
        .hero-eyebrow { font-size: 10px; letter-spacing: 0.2em; }
        @media (min-width: 768px) { .hero-eyebrow { font-size: 0.75rem; letter-spacing: 0.32em; } }
        .hero-script-text { font-size: 1.15rem; max-width: 18rem; padding: 0 1rem; }
        @media (min-width: 768px) { .hero-script-text { font-size: 2rem; max-width: 36rem; padding: 0; } }
      `}</style>
      <Sparkle
        size={56}
        fill="var(--accent2)"
        className="hero-floater absolute top-[18%] left-[10%] -rotate-12"
      />
      <Sparkle
        size={44}
        fill="var(--accent)"
        className="hero-floater absolute top-[22%] right-[12%] rotate-6"
      />
      <Sparkle
        size={50}
        fill="var(--accent3)"
        className="hero-floater absolute bottom-[20%] left-[14%] rotate-12"
      />
      <Sparkle
        size={64}
        fill="var(--accent4)"
        className="hero-floater absolute bottom-[16%] right-[10%] -rotate-6"
      />

      {/* Main sticker card */}
      <div className="hero-card relative z-10 inline-flex flex-col items-center gap-6 max-w-3xl">
        <div className="hero-eyebrow font-mono uppercase flex items-center gap-2 opacity-60 text-center">
          <span>✦</span>
          <span>where talent gets paid & brands get results</span>
          <span>✦</span>
        </div>

        <h1 className="font-display text-[clamp(4rem,16vw,12rem)] leading-[0.85] tracking-[-0.04em] italic flex items-center justify-center">
          <span className="hero-letter inline-block">I</span>
          <span className="hero-letter inline-block">C</span>
          <span className="hero-star hero-star-box relative inline-flex items-center justify-center align-middle">
            <span
              aria-hidden
              className="hero-star-glow absolute inset-0 rounded-full pointer-events-none"
              style={{
                background: "radial-gradient(circle, var(--accent4) 0%, var(--accent) 35%, transparent 70%)",
                filter: "blur(22px)",
                opacity: 0.45,
              }}
            />
            <span className="hero-star-spin relative inline-flex [&>svg]:w-full [&>svg]:h-full w-full h-full">
              <Sparkle size={120} fill="var(--accent4)" strokeWidth={6} />
            </span>
          </span>
          <span className="hero-letter inline-block">N</span>
          <span className="hero-letter inline-block">S</span>
        </h1>

        <p className="hero-script hero-script-text font-script -mt-2 text-center" style={{ color: "var(--color-muted)" }}>
          talent gets paid in 48h &middot; brands get content that converts
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 md:gap-4">
          <Link href="/talents" className="hero-cta btn-primary">
            Join as talent
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link href="/brands" className="hero-cta btn-ghost">
            Post a brief
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
