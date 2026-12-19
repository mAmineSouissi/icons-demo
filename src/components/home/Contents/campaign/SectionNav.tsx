import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const SECTION_COUNT = 8;

export const SectionNav = () => {
  const [active, setActive] = React.useState(0);
  const ref = React.useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const wrapper = document.querySelector("[data-home-sections]");
    if (!wrapper) return;

    const sections = Array.from(wrapper.children).filter(
      (el) =>
        el.tagName !== "STYLE" &&
        !el.classList.contains("scroll-sparkle-wrap") &&
        !(el as HTMLElement).dataset.sectionNav,
    );

    sections.forEach((section, i) => {
      ScrollTrigger.create({
        trigger: section as HTMLElement,
        start: "top center",
        end: "bottom center",
        onToggle: (self) => {
          if (self.isActive) setActive(i);
        },
      });
    });
  });

  return (
    <div
      ref={ref}
      data-section-nav
      className="fixed right-4 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2.5 max-md:hidden"
      style={{ mixBlendMode: "difference" }}
    >
      {Array.from({ length: SECTION_COUNT }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Section ${i + 1}`}
          className="w-2 h-2 rounded-full border border-white/50 transition-all duration-300"
          style={{
            background: i === active ? "#ffffff" : "transparent",
            transform: i === active ? "scale(1.4)" : "scale(1)",
          }}
          onClick={() => {
            const wrapper = document.querySelector("[data-home-sections]");
            if (!wrapper) return;
            const sections = Array.from(wrapper.children).filter(
              (el) =>
                el.tagName !== "STYLE" &&
                !el.classList.contains("scroll-sparkle-wrap") &&
                !(el as HTMLElement).dataset.sectionNav,
            );
            const target = sections[i] as HTMLElement | undefined;
            if (target) {
              target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }}
        />
      ))}
    </div>
  );
};
