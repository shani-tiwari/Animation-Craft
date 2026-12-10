
import { useRef, useEffect } from "react";

export default function ParallaxCards() {
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        const cards = Array.from(container.querySelectorAll(".card"));

        // 1) Put cards in random positions on screen
        function placeCardsRandomly() {
            const vw = window.innerWidth;
            const vh = window.innerHeight;

            cards.forEach((card) => {
                const cardRect = card.getBoundingClientRect();

                const maxX = vw - cardRect.width;
                const maxY = vh - cardRect.height;

                const randomX = Math.random() * maxX;
                const randomY = Math.random() * maxY;

                card.style.position = "fixed";
                card.style.left = `${randomX}px`;
                card.style.top = `${randomY}px`;
            });
        }

        // 2) Mouse move parallax (opposite direction)
        function handleMouseMove(e) {
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;

            const deltaX = e.clientX - centerX;
            const deltaY = e.clientY - centerY;

            const factor = -0.05;

            cards.forEach((card, index) => {
                const depth = 1 + index * 0.5;

                const moveX = deltaX * factor * depth;
                const moveY = deltaY * factor * depth;

                card.style.transform = `translate(${moveX}px, ${moveY}px)`;
            });
        }

        // 3) Reset transform when mouse leaves window
        function resetPositions() {
            cards.forEach((card) => {
                card.style.transform = "translate(0, 0)";
            });
        }

        // 4) Init
        placeCardsRandomly();

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseleave", resetPositions);
        window.addEventListener("resize", placeCardsRandomly);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseleave", resetPositions);
            window.removeEventListener("resize", placeCardsRandomly);
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 overflow-hidden pointer-events-none"
        >
            {Array.from({ length: 20 }).map((_, index) => (
                <div
                    key={index}
                    className="card absolute size-24 md:size-32 bg-white/10 border border-white/20 rounded-xl backdrop-blur-sm"
                />
            ))}
        </div>
    );
}
