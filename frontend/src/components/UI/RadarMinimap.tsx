import { useEffect, useRef } from "react";

export interface Blip { x: number; z: number; kind: "player" | "enemy" | "boss" | "ally" }

export function RadarMinimap({ blips, range = 400 }: { blips: Blip[]; range?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvasRef.current; if (!c) return;
    const ctx = c.getContext("2d")!;
    const size = c.width;
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = "rgba(0,40,20,0.5)"; ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = "#3ecf6e"; ctx.beginPath(); ctx.arc(size / 2, size / 2, size / 2 - 2, 0, Math.PI * 2); ctx.stroke();
    blips.forEach((b) => {
      const x = size / 2 + (b.x / range) * (size / 2);
      const y = size / 2 + (b.z / range) * (size / 2);
      ctx.fillStyle = b.kind === "player" ? "#fff" : b.kind === "boss" ? "#ff4444" : b.kind === "ally" ? "#44aaff" : "#ffcc55";
      ctx.beginPath(); ctx.arc(x, y, b.kind === "boss" ? 4 : 2, 0, Math.PI * 2); ctx.fill();
    });
  }, [blips, range]);
  return (
    <canvas ref={canvasRef} width={140} height={140}
      style={{ position: "absolute", bottom: 16, right: 16, border: "1px solid #3ecf6e", borderRadius: "50%" }}/>
  );
}
