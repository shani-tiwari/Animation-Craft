// apne kaam aayega

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Order = top strip to bottom strip. Remove entries to get fewer strips (6 to 8).
const FRONT_SHADES = [
  "bg-brand-100",
  "bg-brand-200",
  "bg-brand-300",
  "bg-brand-400",
  "bg-brand-500",
  "bg-brand-600",
  "bg-brand-700",
  "bg-brand-800",
];

// Back face: dark to light (the same shades, reversed).
const BACK_SHADES = [
  "bg-brand-800",
  "bg-brand-700",
  "bg-brand-600",
  "bg-brand-500",
  "bg-brand-400",
  "bg-brand-300",
  "bg-brand-200",
  "bg-brand-100",
];

export default function FlipStrips() {
  const container = useRef(null);

  useGSAP(() => {
      const strips = gsap.utils.toArray(".strip");

      gsap.to(strips, {
        rotateY: 90, // 180
        ease: "none",
        stagger: 0.1,
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          pin: true
        },
      });
    },{ scope: container });

  return (
    <section ref={container} className="h-[200vh] relative">
      {/* sticky wrapper fills the screen and centers the strips */}
      <div className="h-screen flex items-center justify-center perspective-midrange">
        <div className="flex flex-col transform-3d">
          {FRONT_SHADES.map((front, i) => (
            <div key={i} className="strip relative w-64 h-8 transform-3d">
                {/* Front face: pushed forward by half the strip's depth (h-8 = 32px, so 16px(1rem)) */}
                <div className={`absolute inset-0 ${front} transform-[translateZ(1rem)]`} > Shani </div>

                {/* Bottom face: turned to face down, then pushed out by the same 16px */}
                <div className={`absolute inset-0 ${BACK_SHADES[i]} transform-[rotateX(-90deg)_translateZ(1rem)]`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};