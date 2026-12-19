import { RefObject } from "react";

export interface AboutAnimationRefs {
  root: RefObject<HTMLDivElement | null>;
  manifesto: RefObject<HTMLElement | null>;
  timeline: RefObject<HTMLDivElement | null>;
  team: RefObject<HTMLDivElement | null>;
  marquee: RefObject<HTMLDivElement | null>;
}
