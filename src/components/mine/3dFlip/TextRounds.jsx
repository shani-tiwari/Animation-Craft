import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);


export default function TextRounds() {
  const container = useRef(null);
 
    useGSAP(() => {
    const strips = gsap.utils.toArray(".strip");

    gsap.set(strips, {
        rotateY: 270,
        // rotateX: 90,
        transformOrigin: "50% 50% 0px",
    });
    const Rval = 270 + 180;
    gsap.to(strips, {
        rotateY: Rval,
        ease: "none",
        stagger: 0.1,
        transformOrigin: "50% 50% 0px",

        scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        pin: true,
        },
    });
    }, { scope: container });

  return (
    <section ref={container} className="h-[140vh] relative">
      {/* <div className="h-screen w-full flex items-center justify-center text-3xl text-white"> scroll </div> */}
      <div className="h-screen flex items-center perspective-midrange ">

        <div className="flex flex-col justify-center transform-3d h-96 w-full items-center   ">
          {['Englishaana', 'Germanana', "Spanishshh"].map((lan, i) => (
            <div key={i} className="strip relative w-fit h-fit flex-1 transform-3d ">
                <div className={`absolute inset-0 size-fit min-h-20 translate-x-[-50%] text-9xl text-white `} > 
                    {lan} 
                </div>
                {/* <div className={`absolute inset-0 size-fit min-h-20 transform-[translateZ(1rem)] text-9xl text-white `} > 
                    {lan} 
                </div> */}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};