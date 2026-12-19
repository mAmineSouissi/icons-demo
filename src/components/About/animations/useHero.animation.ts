import gsap from "gsap";

export function heroAnimation() {
  gsap.fromTo(
    ".ab-word",
    {
      opacity: 0,
      y: 40,
      rotate: 2,
    },
    {
      opacity: 1,
      y: 0,
      rotate: 0,
      duration: 0.85,
      ease: "power3.out",
      stagger: 0.07,
    },
  );

  gsap.fromTo(
    ".ab-hero-sub",
    {
      opacity: 0,
      y: 20,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: "power2.out",
      delay: 0.55,
      overwrite: "auto",
    },
  );

  gsap.fromTo(
    ".ab-hero-cta",
    {
      opacity: 0,
      y: 16,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: "power2.out",
      stagger: 0.1,
      delay: 0.72,
      overwrite: "auto",
    },
  );

  gsap.fromTo(
    ".ab-hero-badge",
    {
      opacity: 0,
      y: 12,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.4,
      ease: "power2.out",
      stagger: 0.08,
      delay: 0.3,
      overwrite: "auto",
    },
  );
}
