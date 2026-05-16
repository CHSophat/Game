import type { Jet } from "../../types/Jet";

function Bar({ label, value, max }: { label: string; value: number; max: number }) {
  return (
    <div style={{ margin: "6px 0", fontSize: 12 }}>
      <div style={{ opacity: 0.7, marginBottom: 2 }}>{label}</div>
      <div style={{ background: "#222", height: 8 }}>
        <div style={{ width: `${(value / max) * 100}%`, background: "#3b82f6", height: 8 }}/>
      </div>
    </div>
  );
}

export function JetStats({ jet }: { jet: Jet }) {
  return (
    <div>
      <Bar label="Speed"    value={jet.speed}    max={60} />
      <Bar label="Armor"    value={jet.armor}    max={150} />
      <Bar label="Damage"   value={jet.damage}   max={20} />
      <Bar label="Missiles" value={jet.missileCapacity} max={10} />
    </div>
  );
}
