import { useRef, useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import SofaScene from "./SofaScene";
import { cn } from "../lib/cn";

function Layer({ image, alt, variant, state }) {
  if (image) {
    return (
      <img
        src={image}
        alt={alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="h-full w-full object-cover"
      />
    );
  }

  return <SofaScene variant={variant} state={state} />;
}

export default function BeforeAfter({
  before,
  after,
  beforeAlt = "Before sofa repair",
  afterAlt = "After sofa repair",
  variant = "three-seater",
  className,
}) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(98, Math.max(2, next)));
  };

  const handlePointerDown = (event) => {
    draggingRef.current = true;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event) => {
    if (!draggingRef.current) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = (event) => {
    draggingRef.current = false;
    event.currentTarget.releasePointerCapture?.(event.pointerId);
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      setPosition((value) => Math.max(2, value - 5));
    } else if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      setPosition((value) => Math.min(98, value + 5));
    } else if (event.key === "Home") {
      event.preventDefault();
      setPosition(2);
    } else if (event.key === "End") {
      event.preventDefault();
      setPosition(98);
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative touch-pan-y select-none overflow-hidden bg-navy-50",
        className,
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <div className="absolute inset-0">
        <Layer
          image={after}
          alt={afterAlt}
          variant={variant}
          state="after"
        />
      </div>
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Layer
          image={before}
          alt={beforeAlt}
          variant={variant}
          state="before"
        />
      </div>

      <span className="absolute left-3 top-3 rounded-full bg-navy/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur">
        Before
      </span>
      <span className="absolute right-3 top-3 rounded-full bg-orange px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-navy-900">
        After
      </span>

      <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-navy/80 px-2.5 py-1 text-[10px] font-semibold text-white/90 backdrop-blur">
        <ArrowLeftRight className="h-3 w-3" aria-hidden="true" />
        Drag to compare
      </span>

      <div
        className="absolute inset-y-0 z-10 w-[2px] bg-white/90 shadow-[0_0_12px_rgba(0,0,0,0.35)]"
        style={{ left: `${position}%` }}
      >
        <button
          type="button"
          role="slider"
          aria-label="Before and after comparison slider"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          aria-valuetext={`${Math.round(position)}% before image visible`}
          onKeyDown={handleKeyDown}
          className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-white text-navy shadow-lg ring-1 ring-black/10 transition-transform hover:scale-105 sm:h-11 sm:w-11"
        >
          <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
