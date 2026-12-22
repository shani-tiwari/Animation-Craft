import { cn } from "../../lib/utils";

/**
 * initial - bg-size-[12px_12px] (same values straight connected lines)
 */

export default function BorderLines() {
  return (
    <div>
      <style>{css}</style>
      <HorizontalScale className="absolute inset-x-0 top-0 z-99" side="top" />
      <HorizontalScale className="absolute inset-x-0 bottom-0 z-99" side="bottom"/>
      <VerticalScale className="absolute inset-y-0 left-0 z-99" side="right" />
      <VerticalScale className="absolute inset-y-0 right-0 z-99" side="left" />
    </div>
  );
}

const HorizontalScale = ({ className, side }) => (
  <div
    //  w lesser then `VerticalScale width` in total and mx-auto...
    className={cn(
      "animate-move-down h-(--line-size) relative flex justify-center  w-[calc(100%-2rem)] mx-auto border-border bg-size-[20px_6px] pointer-events-none",
      "bg-[repeating-linear-gradient(315deg,var(--line-pattern),var(--line-pattern)_0.1px,transparent_1px,transparent_50%)]",
      className,
      side === "top" ? "border-b" : "border-t",
    )}
  >
    <div
      className={cn(
        "absolute w-[calc(100%+2rem)] h-px bg-border",
        side && `${side}-0`,
      )}
    ></div>
    {/* to match top/bottom border till end point and not as width */}
  </div>
);

const VerticalScale = ({ className, side }) => {
  return (
    <div
      className={cn(
        "animate-move-side relative w-(--line-size) h-full border-border bg-size-[6px_20px] pointer-events-none",
        "bg-[repeating-linear-gradient(315deg,var(--line-pattern),var(--line-pattern)_0.1px,transparent_1px,transparent_50%)]",
        className,
        side === "left" ? "border-r" : "border-l",
      )}
    >
      <div
        className={cn(
          "absolute h-[calc(100%-2rem+2px)] top-3.75 w-px bg-border",
          side && `${side}-0`,
        )}
      >
        {/* `top` same as `HorizontalScale height` with 1px less to match/connect corners with seamlessly */}
      </div>
    </div>
  );
};

const css = `
:root {
  --line-pattern: #171717;
}
@theme inline {
  --color-line-pattern: var(--line-pattern); 
}
  
@keyframes move-down {
  from { background-position: 0 0; }
  to { background-position: 0 60px; }
}
.animate-move-down {
  animation: move-down 10s linear infinite;
}

@keyframes move-side {
  from { background-position: 0 0; }
  to { background-position: 0 60px; }
}
.animate-move-side {
  animation: move-side 10s linear infinite;
}
`;
// @media (prefers-reduced-motion: reduce) {
//   .animate-move-down {
//     animation: none;
//   }
// }
