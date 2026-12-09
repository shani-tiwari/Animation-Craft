import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";


export default function SourTape(){

    const ref = useRef(null);

    useGSAP(() => {

        const container = ref.current;
        const stickerBox = container.querySelector(".sticker-box");
        const sticker = container.querySelector(".sticker");
        const stripCount = 80;
        const strips = [];
        sticker.innerHTML = ""

        for (let index = 0; index < stripCount; index++) {
            const strip = document.createElement("div");
            strip.className = "strip";
            strip.style.setProperty("--i", index);
            strip.innerHTML = '<div class="ink"></div><div class="shine"></div><div class="back"></div>';
            sticker.append(strip);
            strips.push(strip);
        };

        const pose = { alpha: 0, scale: 0.62, tilt: -78, rise: 0.064, bend: 1.85, fold: 1, wave: 0.35, phase: 0, shine: 0 };

        function drawSticker() {
            const width = stickerBox.offsetWidth;
            const stripWidth = width / stripCount;
            const angles = [];
            const centers = [];
            let x = 0;
            let z = 0;

            for (let index = 0; index < stripCount; index++) {
                const along = (index + 0.5) / stripCount;
                const crease = gsap.utils.clamp(0, 1, (along - 0.22) / 0.18);
                const angle = pose.bend * (along - 0.5) + pose.fold * crease * crease * (3 - 2 * crease) + pose.wave * Math.sin(2 * Math.PI * (1.95 * along - pose.phase));
                angles.push(angle);
                centers.push({ x: x + Math.cos(angle) * stripWidth / 2, z: z + Math.sin(angle) * stripWidth / 2 });
                x += Math.cos(angle) * stripWidth;
                z += Math.sin(angle) * stripWidth;
            }

            const shiftX = (width - x) / 2;
            const middleZ = centers[stripCount / 2].z;
            const stickerTransform = `translateY(${pose.rise * width}px) rotateX(${pose.tilt}deg) scale3d(${pose.scale}, ${pose.scale}, ${pose.alpha < 1 ? 0.001 : 1})`;
            strips.forEach((strip, index) => {
                const facing = Math.cos(angles[index]);
                const moveX = centers[index].x + shiftX - width / 2;
                strip.style.transform = `${stickerTransform} translate3d(${moveX}px, 0, ${centers[index].z - middleZ}px) rotateY(${-angles[index]}rad) translateX(${width / 2 - (index + 0.5) * stripWidth}px)`;
                strip.style.setProperty("--light", Math.max(0.2, facing < 0 ? -facing : 1 - 0.48 * (1 - facing)));
                strip.classList.toggle("flipped", facing < 0);
            });

            [...strips.keys()].sort((a, b) => centers[a].z - centers[b].z).forEach((index, order) => (strips[index].style.zIndex = order));
            sticker.style.opacity = pose.alpha;
            sticker.style.setProperty("--shine", pose.shine);
        };

        const intro = gsap.timeline();

        intro
        .call(() => gsap.ticker.add(drawSticker), null, 1)
        .to(pose, { alpha: 1, duration: 0.26, ease: "none" }, 1)
        .to(pose, { scale: 1, duration: 0.92, ease: "back.out(2.8)" }, 1)
        .to(pose, { tilt: 0, duration: 0.92, ease: "back.out(2.24)" }, 1)
        .to(pose, { rise: 0, duration: 0.92, ease: "power3.out" }, 1)
        .to(pose, { phase: 0.6, duration: 2, ease: "none" }, 1)
        .to(pose, { shine: 1, duration: 1.06, ease: "power1.inOut" }, 1)
        .to(pose, { fold: 0, duration: 0.74, ease: "sine.inOut" }, 1.24)
        .to(pose, { bend: -1.33, duration: 0.74, ease: "sine.inOut" }, 1.24)
        .to(pose, { wave: 0, duration: 2, ease: "elastic.out(1, 0.42)" }, 1.24)
        .to(pose, { bend: 0, duration: 0.4, ease: "sine.inOut" }, 1.98)
        .call(() => gsap.ticker.remove(drawSticker), null, 3.24);

    }, {scope: ref})
    return(
          <div ref={ref} className="w-full h-screen flex items-center justify-center bg-lime-600">
            <style>{css}</style>
            <div className="panel z-7">
            <div className="sticker-box ">
                <div className="sticker"></div>
            </div>
            </div>

        </div>
    )
};

const css = `
  .sticker-box {
    position: relative;
    width: 15vw;
    aspect-ratio: 191 / 118;
    perspective: 99vw;
  }

  .sticker {
    --shine: 0;
    --width: 15vw;
    --height: calc(15vw * 118 / 191);
    --strip: calc(15vw / 64);
    position: absolute;
    inset: 0;
    opacity: 0;
    perspective: inherit;
    transform-style: flat;
  }

  .strip {
    position: absolute;
    top: 0;
    left: calc(var(--i) * var(--strip));
    width: calc(var(--strip) + 4px);
    height: 100%;
    transform-origin: calc(var(--width) / 2 - var(--i) * var(--strip)) 25%;
  }

  .strip div {
    position: absolute;
    inset: 0;
    background-repeat: no-repeat;
    background-size: var(--width) var(--height);
    background-position: calc(var(--i) * var(--strip) * -1) 0;
    mask-image: url(assets/logo.png);
    mask-repeat: no-repeat;
    mask-size: var(--width) var(--height);
    mask-position: calc(var(--i) * var(--strip) * -1) 0;
  }

  .strip .ink {
    background-image: url(assets/logo.png);
    filter: brightness(var(--light, 1));
  }

  .strip .shine {
    background-image: linear-gradient(118deg, rgba(255, 255, 255, 0) 20%, rgba(255, 255, 255, 0.16) 50%, rgba(255, 255, 255, 0) 80%);
    background-position: calc(var(--i) * var(--strip) * -1 + (var(--shine) * 2 - 1) * var(--width)) 0;
    mix-blend-mode: screen;
  }

  .strip .back {
    background: #60a000;
    filter: brightness(var(--light, 1));
    opacity: 0;
  }

  .strip.flipped .ink,
  .strip.flipped .shine {
    opacity: 0;
  }

  .strip.flipped .back {
    opacity: 1;
  }
`;