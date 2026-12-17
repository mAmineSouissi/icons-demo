"use client";

import React from "react";
import { useAboutAnimations } from "../About/hooks/useAboutAnimations";
import { useAboutRefs } from "../About/hooks/useAboutRefs";
import { Hero } from "../About/sections/Hero";
import { PowerStrip } from "../About/sections/PowerStrip";
import { FilmReel } from "../About/sections/FilmReel";
import { PinnedManifesto } from "../About/sections/PinnedManifesto";
import { Values } from "../About/sections/Values";
import { Timeline } from "../About/sections/TimeLine";
import { WeBelieve } from "../About/sections/WeBelieve";
import { Impact } from "../About/sections/Impact";
import { Team } from "../About/sections/Team";
import { PressMarquee } from "../About/sections/PressMarquee";
import { FinalCTA } from "../About/sections/FinalCTA";

/* ─── Page ───────────────────────────────────────────────────────── */

export const AboutPage = () => {
  const { manifestoRef, marqueeRef, rootRef, teamGridRef, timelineRef } =
    useAboutRefs();
  useAboutAnimations({
    root: rootRef,
    manifesto: manifestoRef,
    timeline: timelineRef,
    team: teamGridRef,
    marquee: marqueeRef,
  });

  return (
    <div ref={rootRef} className="min-h-screen relative">
      <div className="relative z-10">
        {/* ── HERO ───────────────────────────────────────────────── */}
        <Hero />
        {/* ── FILM — pinned, grows to full-bleed ──────────────────── */}
        <FilmReel />
        {/* ── POWER STRIP ─────────────────────────────────────────── */}
        <PowerStrip />
        {/* ── PINNED MANIFESTO ────────────────────────────────────── */}
        <PinnedManifesto
          manifestoRef={manifestoRef as React.RefObject<HTMLElement>}
        />
        {/* ── VALUES ──────────────────────────────────────────────── */}
        <Values />
        {/* ── TIMELINE ────────────────────────────────────────────── */}
        <Timeline
          timelineRef={timelineRef as React.RefObject<HTMLDivElement>}
        />
        {/* ── WE BELIEVE ──────────────────────────────────────────── */}
        <WeBelieve />
        {/* ── IMPACT ──────────────────────────────────────────────── */}
        <Impact />
        {/* ── TEAM ────────────────────────────────────────────────── */}
        <Team teamGridRef={teamGridRef as React.RefObject<HTMLDivElement>} />
        {/* ── PRESS MARQUEE ───────────────────────────────────────── */}
        <PressMarquee
          marqueeRef={marqueeRef as React.RefObject<HTMLDivElement>}
        />
        {/* ── FINAL CTA ───────────────────────────────────────────── */}
        <FinalCTA />
      </div>
    </div>
  );
};
