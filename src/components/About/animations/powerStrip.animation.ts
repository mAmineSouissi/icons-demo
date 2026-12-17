import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { dur, ease, stagger } from "@/lib/motion";

export function powerStripAnimation() {
    ScrollTrigger.batch(".ab-ps-cell", {
        start: "top 88%",
        onEnter(elements) {
            gsap.fromTo(
                elements,
                {
                    opacity: 0,
                    y: 50,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: dur.slow,
                    ease: ease.cinematic,
                    stagger: stagger.normal,
                    overwrite: "auto",
                },
            );
        },
    });
}