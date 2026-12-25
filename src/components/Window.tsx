import { Minus, Plus } from "lucide-react";
import { type CSSProperties, type PointerEvent, type ReactNode, useId, useRef, useState } from "react";

interface Props {
  title: string;
  className?: string;
  delay?: number;
  children: ReactNode;
}

let topmost = 1;

/** An app window: drag it by the title bar with a mouse, double-click to send it home, or roll it up. */
export function Window({ title, className = "", delay = 0, children }: Props) {
  const [rolled, setRolled] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const at = useRef({ x: 0, y: 0 });
  const grab = useRef<{ id: number; x: number; y: number } | null>(null);
  const bodyId = useId();

  const place = (x: number, y: number) => {
    at.current = { x, y };
    ref.current!.style.translate = `${x}px ${y}px`;
  };

  const down = (e: PointerEvent) => {
    // On touch screens a drag means scroll, so windows stay put.
    if (e.pointerType === "touch" || e.button !== 0 || grab.current || (e.target as Element).closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    grab.current = { id: e.pointerId, x: e.clientX - at.current.x, y: e.clientY - at.current.y };
    ref.current!.style.zIndex = String(++topmost);
    ref.current!.dataset.held = "";
  };
  const move = (e: PointerEvent) => {
    if (grab.current?.id !== e.pointerId) return;
    const box = ref.current!.getBoundingClientRect();
    const homeX = box.left - at.current.x;
    const x = e.clientX - grab.current.x;
    // Always leave enough on screen to grab again.
    const min = 120 - homeX - box.width;
    const max = innerWidth - 120 - homeX;
    place(Math.min(max, Math.max(min, x)), e.clientY - grab.current.y);
  };
  const up = (e: PointerEvent) => {
    if (grab.current?.id !== e.pointerId) return;
    grab.current = null;
    delete ref.current!.dataset.held;
  };

  return (
    <div ref={ref} className={`window ${className}`} data-reveal style={{ "--delay": `${delay}ms` } as CSSProperties}>
      <div
        className="window__bar"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onDoubleClick={() => place(0, 0)}
      >
        <span>{title}</span>
        <button
          type="button"
          aria-expanded={!rolled}
          aria-controls={bodyId}
          aria-label={`${rolled ? "Unroll" : "Roll up"} ${title}`}
          onClick={() => setRolled(!rolled)}
        >
          {rolled ? <Plus size={16} aria-hidden="true" /> : <Minus size={16} aria-hidden="true" />}
        </button>
      </div>
      <div className="window__body" id={bodyId} hidden={rolled}>
        {children}
      </div>
    </div>
  );
}
