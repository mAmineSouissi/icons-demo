import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  beliefsAnimation,
  filmAnimation,
  heroAnimation,
  manifestoAnimation,
  marqueeAnimation,
  powerStripAnimation,
  revealAnimation,
  teamAnimation,
  timelineAnimation,
  valuesAnimation,
} from "../animations";
import { AboutAnimationRefs } from "../animations/types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function useAboutAnimations(refs: AboutAnimationRefs) {
  useGSAP(
    () => {
      teamAnimation(refs.team);

      heroAnimation();
      filmAnimation();
      powerStripAnimation();
      manifestoAnimation(refs.manifesto);
      valuesAnimation();
      timelineAnimation(refs.timeline);
      marqueeAnimation(refs.marquee);
      beliefsAnimation();
      revealAnimation();
    },
    {
      scope: refs.root,
    },
  );
}
