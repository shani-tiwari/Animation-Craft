import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FRONT_SHADES = [
  "bg-blue-200",
  "bg-blue-300",
  "bg-blue-400",
  "bg-blue-500",
  "bg-blue-600",
  "bg-blue-700",
  "bg-blue-800",
  "bg-blue-900",
];



// add images on each strip - front one, back one
export default function FlipStrip2() {
  const container = useRef(null);
  const [flag, setFlag] = useState(false);

  function runAnimation(){
    const strips = gsap.utils.toArray(".strip",  container.current );
    gsap.to(strips,{ 
      rotateY: flag ? 0 : 90,
      // rotateX: flag ? 0 : 180,
      stagger: 0.05,
      ease: "power1.in",
      duration: 0.6
    });
    setFlag(!flag);
  };


  return (
    <section ref={container}
      className="h-[200vh] relative w-full z-999"
      style={{
        "--width": "40px",
        "--height": "300px",
      }}
    >
      <div className="h-screen flex items-center justify-center perspective-midrange">
        <div className="flex flex-row transform-3d">
          {FRONT_SHADES.map((front, i) => {
            const back = FRONT_SHADES[FRONT_SHADES.length - 1 - i];

            return (
              <div
                key={i} onClick={() => runAnimation()}
                className="strip relative w-(--width) h-(--height) shrink-0 transform-3d cursor-pointer"
              >
                {/* Front */}
                <div
                  className={`absolute inset-0 ${front} transform-[translateZ(calc(var(--width)/2))]`}
                />

                {/* Back */}
                <div
                  className={`absolute inset-0 ${back} transform-[rotateY(-90deg)_translateZ(calc(var(--width)/2))]`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Strips tilted at 120° can give a window-like appearance. 