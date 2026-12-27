import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "./loopsi.css";

gsap.registerPlugin(ScrollTrigger);
const CONFIG = { pinDuration: 3, initialCardSpacing: 40, initialCornerRadius: 24, cropStart: { top: 40, bottom: 40, left: 40, right: 40 }, cropEnd: { top: 12, bottom: 12, left: 12, right: 12 }, tagRevealWindow: { start: 0.25, end: 0.85 }, tagDuration: 0.15, };

export default function Loopsi() {
  const containerRef = useRef(null);
  const cardRef = useRef(null);
  const tagsWrapperRef = useRef(null);
  const openingBracketRef = useRef(null);
  const closingBracketRef = useRef(null);

  useGSAP(
    () => {
      // Initialize Lenis Smooth Scroll & sync with ScrollTrigger
      const lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);

      const updateLenis = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(updateLenis);
      gsap.ticker.lagSmoothing(0);

      const card         = cardRef.current;
      const tagsWrapper  = tagsWrapperRef.current;
      const bracketOpen  = openingBracketRef.current;
      const bracketClose = closingBracketRef.current;

      // Collect and sort pill tags by data-order attribute
      const tagElements = Array.from(tagsWrapper.querySelectorAll(".pill-tag"));
      const sortedTags = [...tagElements].sort(
        (a, b) => Number(a.dataset.order) - Number(b.dataset.order),
      );

      const firstTag = tagElements[0]; 
      const lastTag = tagElements[tagElements.length - 1];

      // GSAP Utilities & Easing
      const clamp       = gsap.utils.clamp(0, 1);
      const interpolate = gsap.utils.interpolate;
      const frameEase   = gsap.parseEase("power2.inOut");
      const tagEase     = gsap.parseEase("power1.out");

      // Set initial CSS Variable values on the card container
      gsap.set(card, {
        "--card-side-spacing": `${CONFIG.initialCardSpacing}px`,
        "--card-corner-radius": `${CONFIG.initialCornerRadius}px`,
        "--top": `${CONFIG.cropStart.top}%`,
        "--bottom": `${CONFIG.cropStart.bottom}%`,
        "--left": `${CONFIG.cropStart.left}%`,
        "--right": `${CONFIG.cropStart.right}%`,
      });

      const wrapperRect = tagsWrapper.getBoundingClientRect(); 
      const firstTagRect = firstTag.getBoundingClientRect(); 
      const lastTagRect = lastTag.getBoundingClientRect();
      const bracketWidth = bracketOpen.offsetWidth; 

      const startOpenX = -bracketWidth; 
      const startCloseX = bracketWidth; 
      const startY = 0; 

      // offsetWidth (which is unaffected by CSS transform: scale(0.33))
      const wrapperCenterX = wrapperRect.left + wrapperRect.width / 2;
      
      const firstTagLeft = (firstTagRect.left + firstTagRect.width / 2) - (firstTag.offsetWidth / 2);
      const lastTagRight = (lastTagRect.left + lastTagRect.width / 2) + (lastTag.offsetWidth / 2);

      const targetOpenX = (firstTagLeft - wrapperCenterX) - bracketWidth * 1.5;
      const targetOpenY = (firstTagRect.top - wrapperRect.top) + (firstTagRect.height / 2) - (wrapperRect.height / 2);

      const targetCloseX = (lastTagRight - wrapperCenterX) + bracketWidth * 0.5;
      const targetCloseY = (lastTagRect.top - wrapperRect.top) + (lastTagRect.height / 2) - (wrapperRect.height / 2);

      gsap.set(bracketOpen, { x: startOpenX, y: startY }); 
      gsap.set(bracketClose, { x: startCloseX, y: startY });

 
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top bottom",
        end: "top top",
        scrub: true,
        onUpdate: (self) => {
          const cardShape = 1 - self.progress;

          card.style.setProperty(
            "--card-side-spacing",
            `${CONFIG.initialCardSpacing * cardShape}px`
          );

          card.style.setProperty(
            "--card-corner-radius",
            `${CONFIG.initialCornerRadius * cardShape}px`
          );
        },
      });

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: () => `+=${window.innerHeight * CONFIG.pinDuration}`,
        pin: true,
        scrub: true,

        onUpdate: (self) => {
          const rawProgress = self.progress;
          const easedProgress = frameEase(rawProgress);

          const topVal = interpolate(
            CONFIG.cropStart.top,
            CONFIG.cropEnd.top,
            easedProgress
          );

          const bottomVal = interpolate(
            CONFIG.cropStart.bottom,
            CONFIG.cropEnd.bottom,
            easedProgress
          );

          const leftVal = interpolate(
            CONFIG.cropStart.left,
            CONFIG.cropEnd.left,
            easedProgress
          );

          const rightVal = interpolate(
            CONFIG.cropStart.right,
            CONFIG.cropEnd.right,
            easedProgress
          );

          card.style.setProperty("--top", `${topVal}%`);
          card.style.setProperty("--bottom", `${bottomVal}%`);
          card.style.setProperty("--left", `${leftVal}%`);
          card.style.setProperty("--right", `${rightVal}%`);

          gsap.set(bracketOpen, {
            x: interpolate(startOpenX, targetOpenX, easedProgress),
            y: interpolate(startY, targetOpenY, easedProgress),
          });

          gsap.set(bracketClose, {
            x: interpolate(startCloseX, targetCloseX, easedProgress),
            y: interpolate(startY, targetCloseY, easedProgress),
          });

          const { start, end } = CONFIG.tagRevealWindow;
          const totalTags = sortedTags.length;
          const staggerRange = end - start - CONFIG.tagDuration;

          const step = totalTags > 1 ? staggerRange / (totalTags - 1) : 0;

          sortedTags.forEach((tag, idx) => {
            const tagStart = start + idx * step;

            const tagProgress = clamp((rawProgress - tagStart) / CONFIG.tagDuration);

            const easedTagProg = tagEase(tagProgress);

            gsap.set(tag, {
              scale: interpolate(0.33, 1, easedTagProg),
              opacity: interpolate(0, 1, easedTagProg),
              filter: `blur(${interpolate(10, 0, easedTagProg)}px)`,
            });
          });
        },
      });
   

      return () => {
        gsap.ticker.remove(updateLenis);
        lenis.destroy();
      };
    },
    { scope: containerRef },
  );

  return (
    <section className="w-full text-white">
      <div className="page h-screen w-full bg-stone-400 text-black flex items-center justify-center text-6xl">
        The Daily Chaos
      </div>

      {/* Spotlight Section */}
      <section ref={containerRef} className="spotlight relative h-screen w-full overflow-hidden">
        {/* Spotlight Card */}
        <div ref={cardRef} className="spotlight-card">
          <div className="frame-line top"></div>
          <div className="frame-line bottom"></div>
          <div className="frame-line left"></div>
          <div className="frame-line right"></div>

          <div className="corner-handle top-left"></div>
          <div className="corner-handle top-right"></div>
          <div className="corner-handle bottom-left"></div>
          <div className="corner-handle bottom-right"></div>

          <div className="frame-box">
            <p className="copy-block top-left">
              So Much <br /> noise pilling <br /> up around.
            </p>
            <p className="copy-block bottom-right text-right">
              The ideas <br /> you actually <br /> care about.
            </p>
          </div>

          <div ref={tagsWrapperRef} className="tags-wrapper">
            <span ref={openingBracketRef} className="bracket bracket-open">
              ( 
            </span>
            <span ref={closingBracketRef} className="bracket bracket-close">
              )
            </span>

            <div className="tag-row">
              <span className="pill-tag" data-order="10">
                Post the latest Figma link.
              </span>
              <span className="pill-tag" data-order="9">
                Who renamed this?.
              </span>
            </div>

            <div className="tag-row">
              <span className="pill-tag" data-order="7">
                Which version is final?
              </span>
              <span className="pill-tag" data-order="8">
                Is this invoice overdue?
              </span>
            </div>

            <div className="tag-row">
              <span className="pill-tag" data-order="4">
                Who approved this font?
              </span>
              <span className="pill-tag" data-order="5">
                Pinging them again. ?
              </span>
            </div>

            <div className="tag-row">
              <span className="pill-tag" data-order="1">
                Worth the effort.
              </span>
              <span className="pill-tag" data-order="0">
                Can you make it pop?
              </span>
            </div>

            <div className="tag-row">
              <span className="pill-tag" data-order="2">
                Where&apos;s that brief again?
              </span>
              <span className="pill-tag" data-order="3">
                Waiting for assets.
              </span>
            </div>
            <div className="tag-row">
              <span className="pill-tag" data-order="6">
                Where&apos;s that brief again?
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* Outro Section */}
      <section className="h-screen flex items-center justify-center text-center">
        <h2 className="text-3xl font-semibold">End of Experience</h2>
      </section>
    </section>
  );
}
