export function HealthBar({ value, max }: { value: number; max: number }) {
  const ratio = Math.max(0, Math.min(1, value / max));
  return (
    <div style={{ position: "absolute", top: 16, left: 16, width: 220 }}>
      <div style={{ fontSize: 12, opacity: 0.8 }}>HULL</div>
      <div style={{ background: "rgba(0,0,0,0.5)", padding: 2, border: "1px solid #555" }}>
        <div style={{
          width: `${ratio * 100}%`, height: 12,
          background: ratio > 0.4 ? "#3ecf6e" : ratio > 0.2 ? "#e2a73a" : "#e24a4a",
          transition: "width 120ms",
        }}/>
      </div>
    </div>
  );
}
