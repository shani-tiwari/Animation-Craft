
import { useRef, useEffect } from "react";

class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;

        this.radius = (Math.random() * 6) + 2;
        this.life = 1;
        this.decay = Math.random() * 0.02 + 0.01;
        this.hue = Math.random() * 30 + 10;
        this.vx = (Math.random() - 0.5) * 3.5;
        this.vy = (Math.random() - 0.5) * 3.5;
    }

    update() {
        this.life -= this.decay;
        this.radius *= 0.95;
        this.x += this.vx;
        this.y += this.vy;
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.arc(
            this.x,
            this.y,
            Math.max(this.radius, 0),
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `hsla(${this.hue}, 100%, 55%, ${this.life})`;
        ctx.shadowColor = `hsla(${this.hue}, 100%, 5%, ${this.life})`;

        ctx.fill();
    }
}

export default function ParticleTrail() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        let particles = [];
        let animationId;

        function spawnAt(x, y) {
            for (let i = 0; i < 3; i++) {
                particles.push(new Particle(x, y));
            }
        }

        function handleMouseMove(e) {
            spawnAt(e.clientX, e.clientY);
        }

        function handleTouchMove(e) {
            const t = e.touches[0];

            if (t) {
                spawnAt(e.clientX, e.clientY);
            }
        }

        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        function Animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];

                p.update();
                p.draw(ctx);

                if (p.life <= 0 || p.radius <= 0.2) {
                    particles.splice(i, 1);
                }
            }

            animationId = requestAnimationFrame(Animate);
        }

        resize();

        window.addEventListener("resize", resize);
        canvas.addEventListener("mousemove", handleMouseMove);
        canvas.addEventListener("touchmove", handleTouchMove, {
            passive: true,
        });

        Animate();

        return () => {
            window.removeEventListener("resize", resize);
            canvas.removeEventListener("mousemove", handleMouseMove);
            canvas.removeEventListener("touchmove", handleTouchMove);

            cancelAnimationFrame(animationId);
            particles = [];
        };

    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                display: "block",
                width: "100vw",
                height: "100vh",
                background: "#edeaea",
            }}
        />
    );
}
