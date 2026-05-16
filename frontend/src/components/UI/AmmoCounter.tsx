export function AmmoCounter({ missiles, fuel }: { missiles: number; fuel: number }) {
  return (
    <div style={{ position: "absolute", top: 16, right: 16, textAlign: "right" }}>
      <div style={{ fontSize: 12, opacity: 0.7 }}>MISSILES</div>
      <div style={{ fontSize: 22, fontWeight: 700 }}>{missiles}</div>
      <div style={{ fontSize: 12, opacity: 0.7, marginTop: 6 }}>FUEL</div>
      <div style={{ width: 120, background: "rgba(0,0,0,0.5)", border: "1px solid #555", padding: 2, marginLeft: "auto" }}>
        <div style={{ width: `${Math.max(0, Math.min(1, fuel)) * 100}%`, height: 10, background: "#4a90e2" }}/>
      </div>
    </div>
  );
}
