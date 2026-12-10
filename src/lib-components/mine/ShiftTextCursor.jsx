// aone kaam aaygea

import { useRef, useLayoutEffect } from "react";

const lerp = (a, b, n) => (1 - n) * a + n * b;
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const dist = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);



export default function ShiftTextCussor({ titleText = "Move With The Cursor" }) {
    const containerRef = useRef(null);
    const cursorRef = useRef(null);
    const titleRef = useRef(null);

    useLayoutEffect(() => {
        const cursor = cursorRef.current;
        const title = titleRef.current;

        if (!cursor || !title) return;

        // ------------------ Cursor animation

        let mouseX = 9999;
        let mouseY = 9999;

        let cx = mouseX;
        let cy = mouseY;
        let lastX = mouseX;
        let lastY = mouseY;

        const handleMouseMove = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        };

        window.addEventListener("mousemove", handleMouseMove);

        let cursorRaf;

        function animate() {
            cx = lerp(cx, mouseX, 0.18);
            cy = lerp(cy, mouseY, 0.18);

            const vx = mouseX - lastX;
            const vy = mouseY - lastY;

            lastX = mouseX;
            lastY = mouseY;

            const speed = clamp(Math.hypot(vx, vy), 0, 40);
            const stretch = 1 + speed / 60;
            const angle = Math.atan2(vy, vx) * (180 / Math.PI);

            cursor.style.transform = `
                translate3d(${cx}px, ${cy}px, 0)
                rotate(${angle}deg)
                scaleX(${stretch})
                scaleY(${1 / (stretch * 0.4 + 0.6)})
            `;

            cursorRaf = requestAnimationFrame(animate);
        }

        animate();

        // ------------------ Pointer field animation

        const chars = [...title.querySelectorAll(".ch")];

        const state = chars.map(() => ({
            x: 0,
            y: 0,
            tx: 0,
            ty: 0,
        }));

        let rects = [];

        function measure() {
            rects = chars.map((el) => {
                const r = el.getBoundingClientRect();

                return {
                    cx: r.left + r.width / 2,
                    cy: r.top + r.height / 2,
                };
            });
        }

        measure();

        window.addEventListener("resize", measure);

        const RADIUS = 200;
        const STRENGTH = 25;

        let titleRaf;

        function animate2() {
            for (let i = 0; i < chars.length; i++) {
                const r = rects[i];
                const d = dist(mouseX, mouseY, r.cx, r.cy);

                if (d < RADIUS) {
                    const falloff = 1 - d / RADIUS;
                    const angle = Math.atan2(
                        r.cy - mouseY,
                        r.cx - mouseX
                    );

                    state[i].tx = Math.cos(angle) * falloff * STRENGTH;
                    state[i].ty = Math.sin(angle) * falloff * STRENGTH;
                } else {
                    state[i].tx = 0;
                    state[i].ty = 0;
                }

                state[i].x = lerp(state[i].x, state[i].tx, 0.14);
                state[i].y = lerp(state[i].y, state[i].ty, 0.14);

                chars[i].style.transform = `
                    translate3d(${state[i].x}px, ${state[i].y}px, 0)
                `;
            }

            titleRaf = requestAnimationFrame(animate2);
        }

        animate2();

        // ------------------ Cleanup

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("resize", measure);

            cancelAnimationFrame(cursorRaf);
            cancelAnimationFrame(titleRaf);
        };

    }, [titleText]);

    return (
        <div
            ref={containerRef}
            className="relative w-full min-h-screen flex items-center justify-center"
        >
            <style>{css}</style>
            <div ref={cursorRef} className="cursor" />

            <h1
                ref={titleRef}
                id="hero-title"
                className="text-7xl md:text-9xl text-white"
                aria-label={titleText}
            >
                {titleText.split(" ").map((word, index) => (
                    <span className="word" key={index}>
                        {[...word].map((char, i) => (
                            <span className="ch" key={i}>
                                {char}
                            </span>
                        ))}
                        {index !== titleText.split(" ").length - 1 && " "}
                    </span>
                ))}
            </h1>
        </div>
    );
};


const css = `
.cursor {
    position: fixed;
    top: 0;
    left: 0;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: white;
    pointer-events: none;
    z-index: 9999;
    margin-left: -7px;
    margin-top: -7px;
}

.ch {
    display: inline-block;
    will-change: transform;
}`;
