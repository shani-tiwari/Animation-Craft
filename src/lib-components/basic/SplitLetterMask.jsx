import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";


export default function SplitLetterMask() {

    const ref = useRef(null);

    function splitLetters(element) {
      const letters = [...element.textContent.trim()];
      element.textContent = "";
      element.style.setProperty("--letters", letters.length);
      return letters.map((letter, index) => {
        const mask = document.createElement("span");
        const char = document.createElement("span");
        mask.className = "mask";
        char.className = "char";
        char.textContent = letter === " " ? "\u00a0" : letter;
        mask.style.setProperty("--i", index);
        mask.appendChild(char);
        element.appendChild(mask);
        return char;
      });
    };

    useGSAP(() => {
        const titleChars = gsap.utils.toArray(".letter", ref.current).flatMap(el => splitLetters(el));
        gsap.from(gsap.utils.shuffle([...titleChars]), { 
            yPercent: 130, 
            duration: 0.6, 
            stagger: 0.025, 
            ease: "power3.out" 
        })

    }, {scope: ref})
    return (
        <div ref={ref} className="w-full h-fit p-12 flex items-center justify-center ">
            <style>{css}</style>
            <p className=" text-9xl text-white letter">LetterMask</p>
        </div>
    )
};


const css = `.mask {
    display: inline-block;
    overflow: hidden;
    vertical-align: top;
}

.char {
    display: inline-block;
}`