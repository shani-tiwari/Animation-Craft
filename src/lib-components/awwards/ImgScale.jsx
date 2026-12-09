/**
 * image/slides - sideways scale in/out effect
 * appears from right, scales at full in center, scale out to left
 */

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const COLORS = ["bg-red-800", "bg-green-800", "bg-blue-800"];

export default function ImgScale() {

  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const assets = gsap.utils.toArray(".project-item__asset");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".projects__track",
          start: "top top",
          end: "bottom bottom",
          scrub: true, 
        },
      });
      const MIN = 0.3;

      assets.forEach((asset, i) => {
        // tl.fromTo(asset,
        //   { scale: 0, xPercent:0, transformOrigin: "100% 50%" },
        //   { scale: 1, ease: "none", duration: 1 },
        //   i // grow starts at i 
        // )
        // .set(asset, { transformOrigin: "0% 50%" }, i + 1) // flip origin while scale is 1

        // .to(asset, { scale: 0, xPercent: 0, ease: "none", duration: 1 }, i + 1); // shrink starts at i + 1
        tl.fromTo(asset, { xPercent: 100 }, { xPercent: 0, ease: "none", duration: 0.5 }, i)
        tl.fromTo(asset,
          { scale: MIN, autoAlpha: 0, transformOrigin: "100% 50%" },
          { scale: 1, autoAlpha: 1, ease: "none", duration: 1 },
          i
        )
        .set(asset, { transformOrigin: "0% 50%" }, i + 1)
        .to(asset, { scale: MIN, autoAlpha: 0, ease: "none", duration: 1 }, i + 1);
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
      //  (3 assets + 1(extra to scroll)) x 100vh of height 
      <div ref={containerRef} className="projects__track relative h-[600vh]">
        <div className="sticky top-0 flex flex-col h-screen w-full bg-amber-900/60 overflow-hidden"> 
          {COLORS.map((color, i) => ( 
            <div
              key={i}
              className={`project-item__asset h-screen w-full ${color}`}
            />
          ))}
        </div>
      </div>
  );
};

/**
 * 1:  .to(asset, { scale: 0.3, ease: "none", duration: 1 }, i + 1); // shrink starts at i + 1
 *    Keeping this more then 0 can work as heading came and settled on screen
 * 
 * 2: Toggle visibility and opacity instead of X%. 
  * tl.fromTo(asset,
      { scale: MIN, autoAlpha: 0, transformOrigin: "100% 50%" },
      { scale: 1, autoAlpha: 1, ease: "none", duration: 1 },
      i
    )
    .set(asset, { transformOrigin: "0% 50%" }, i + 1)
    .to(asset, { scale: MIN, autoAlpha: 0, ease: "none", duration: 1 }, i + 1);

 */