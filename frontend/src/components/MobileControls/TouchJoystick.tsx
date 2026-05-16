import { useEffect, useRef, useState } from "react";

export interface JoystickInput { x: number; y: number }

export function TouchJoystick({ onChange }: { onChange: (v: JoystickInput) => void }) {
  const baseRef = useRef<HTMLDivElement>(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const active = useRef(false);

  useEffect(() => {
    const base = baseRef.current; if (!base) return;
    const radius = 50;

    function setFromTouch(e: TouchEvent | MouseEvent) {
      const rect = base!.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const p = "touches" in e ? e.touches[0] : (e as MouseEvent);
      let dx = p.clientX - cx, dy = p.clientY - cy;
      const len = Math.hypot(dx, dy);
      if (len > radius) { dx = (dx / len) * radius; dy = (dy / len) * radius; }
      setKnob({ x: dx, y: dy });
      onChange({ x: dx / radius, y: dy / radius });
    }
    const start = (e: any) => { active.current = true; setFromTouch(e); };
    const move = (e: any) => { if (active.current) setFromTouch(e); };
    const end = () => { active.current = false; setKnob({ x: 0, y: 0 }); onChange({ x: 0, y: 0 }); };

    base.addEventListener("touchstart", start, { passive: true });
    base.addEventListener("touchmove", move, { passive: true });
    base.addEventListener("touchend", end);
    base.addEventListener("mousedown", start);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", end);
    return () => {
      base.removeEventListener("touchstart", start);
      base.removeEventListener("touchmove", move);
      base.removeEventListener("touchend", end);
      base.removeEventListener("mousedown", start);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", end);
    };
  }, [onChange]);

  return (
    <div ref={baseRef} style={{
      position: "absolute", bottom: 32, left: 32, width: 120, height: 120,
      borderRadius: "50%", background: "rgba(255,255,255,0.1)", border: "2px solid rgba(255,255,255,0.3)",
      touchAction: "none",
    }}>
      <div style={{
        position: "absolute", left: 60 + knob.x - 24, top: 60 + knob.y - 24,
        width: 48, height: 48, borderRadius: "50%", background: "rgba(255,255,255,0.8)",
      }}/>
    </div>
  );
}
