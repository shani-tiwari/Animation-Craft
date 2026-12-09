
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";


export default function PokeEffect() {
    const ref = useRef(null);

    useGSAP(() => {
        const headline = ref.current.querySelector(".headline");
        const headlineChars = gsap.utils.toArray(".char", headline);

        let pointer = null;
        let waiting = false;

        function poke() {
            waiting = false;

            if (!pointer) return;

            const fontSize = parseFloat(getComputedStyle(headline).fontSize);
            const reach = fontSize * 0.8;

            headlineChars.forEach((char) => {
                const box = char.getBoundingClientRect();

                const centerX = box.left + box.width / 2;
                const centerY = box.top + box.height / 2;

                const closeness = gsap.utils.clamp(
                    0,
                    1,
                    1 - Math.hypot(pointer.x - centerX, pointer.y - centerY) / reach
                );

                const pull = closeness * closeness * (3 - 2 * closeness);

                const side = gsap.utils.clamp(
                    -1,
                    1,
                    (pointer.x - centerX) / (reach * 0.5)
                );

                gsap.to(char, {
                    y: -0.08 * fontSize * pull,
                    rotation: -11 * pull * side,
                    scale: 1 + 0.08 * pull,
                    transformOrigin: "50% 100%",
                    duration: 0.45,
                    ease: "power3.out",
                    overwrite: "auto",
                });
            });
        }

        function handlePointerMove(event) {
            console.log('move')
            pointer = {
                x: event.clientX,
                y: event.clientY,
            };

            if (!waiting) {
                waiting = true;
                requestAnimationFrame(poke);
            }
        }

        function handlePointerLeave() {
            pointer = null;

            gsap.to(headlineChars, {
                y: 0,
                rotation: 0,
                scale: 1,
                duration: 0.9,
                ease: "elastic.out(1, 0.45)",
                stagger: {
                    each: 0.014,
                    from: "center",
                },
                overwrite: "auto",
            });
        }

        headline.addEventListener("pointermove", handlePointerMove);
        headline.addEventListener("pointerleave", handlePointerLeave);

        return () => {
            headline.removeEventListener("pointermove", handlePointerMove);
            headline.removeEventListener("pointerleave", handlePointerLeave);
        };

    }, { scope: ref });

    return (
        // GSAP transforms (y, rotation, scale) have no effect on plain inline elements like <span>, 
        // so even with events firing, the letters wouldn't have moved.
        <div ref={ref} className="w-full h-screen flex items-center justify-center">
            <h1 className="headline  text-9xl text-white">
                <span className="char inline-block">H</span>
                <span className="char inline-block">e</span>
                <span className="char inline-block">l</span>
                <span className="char inline-block">l</span>
                <span className="char inline-block">o</span>
            </h1>
        </div>
    );
}
