import React from "react";

export function useAboutRefs() {
  return {
    rootRef: React.useRef<HTMLDivElement>(null),
    manifestoRef: React.useRef<HTMLElement>(null),
    timelineRef: React.useRef<HTMLDivElement>(null),
    teamGridRef: React.useRef<HTMLDivElement>(null),
    marqueeRef: React.useRef<HTMLDivElement>(null),
  };
}
