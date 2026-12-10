import { cn } from "../../lib/utils"

export default function WavyUnderline() {
  return (
    <>
      <style>{css}</style>
      <div className={cn("wavy-underline-pulse text-2xl text-white/80 font-bold tracking-wider")}>Wavy Underline</div>
    </>
  )
}
const css = `
  @keyframes wave-move {
    from {
      background-position-x: 0;
    }
    to {
      background-position-x: 20px;
    }
  }

  .wavy-underline-pulse {
    position: relative;
    display: inline-block;
  }

  .wavy-underline-pulse::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: -5px;
    width: 100%;
    height: 8px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 10' preserveAspectRatio='none'%3E%3Cpath d='M0 7 C 5 7, 5 3, 10 3 C 15 3, 15 7, 20 7' stroke='%23f5c77a' fill='none' stroke-width='2.5' stroke-linecap='round'/%3E%3C/svg%3E");
    background-repeat: repeat-x;
    background-size: 19px 8px;
    animation:
      wave-move 1s linear infinite,
      pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    filter: drop-shadow(0 0 2px rgb(0, 0, 0));
  }
`