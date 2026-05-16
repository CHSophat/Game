import { useState } from "react";
import { JETS, JetName } from "../../types/Jet";
import { JetStats } from "./JetStats";
import { useGameStore } from "../../store/gameStore";

export function JetSelector() {
  const { selectedJet, setJet, setScreen, setMap } = useGameStore();
  const [hover, setHover] = useState<JetName>(selectedJet);
  const jet = JETS[hover];
  const maps = ["ocean", "desert", "snow", "city", "nightsky"];

  return (
    <div style={{ display: "flex", flexDirection: "column", padding: 24, height: "100%" }}>
      <h2 style={{ marginTop: 0 }}>Choose Your Jet</h2>
      <div style={{ display: "flex", gap: 16, flex: 1 }}>
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {(Object.keys(JETS) as JetName[]).map((name) => {
            const isActive = selectedJet === name;
            return (
              <button key={name}
                onMouseEnter={() => setHover(name)}
                onClick={() => setJet(name)}
                style={{
                  padding: 16, background: isActive ? "#1f2937" : "#111",
                  border: isActive ? "2px solid #3b82f6" : "1px solid #333",
                  color: "#fff", cursor: "pointer", textAlign: "left",
                }}>
                <div style={{ fontSize: 22, fontWeight: 700 }}>{name}</div>
                <div style={{ opacity: 0.6, fontSize: 12 }}>{JETS[name].description}</div>
              </button>
            );
          })}
        </div>
        <div style={{ width: 280, padding: 16, background: "#0a0f1a", border: "1px solid #333" }}>
          <h3 style={{ marginTop: 0 }}>{jet.name}</h3>
          <JetStats jet={jet} />
          <div style={{ marginTop: 16, fontSize: 12, opacity: 0.7 }}>Unlock cost: {jet.unlockCost} coins</div>
        </div>
      </div>
      <div style={{ marginTop: 16, display: "flex", gap: 8, alignItems: "center" }}>
        <span style={{ opacity: 0.7 }}>Map:</span>
        {maps.map((m) => (
          <button key={m} onClick={() => setMap(m)}
            style={{
              padding: "6px 12px",
              background: useGameStore.getState().selectedMap === m ? "#3b82f6" : "#1f2937",
              color: "#fff", border: "none", cursor: "pointer",
            }}>{m}</button>
        ))}
      </div>
      <div style={{ marginTop: 16, display: "flex", justifyContent: "space-between" }}>
        <button onClick={() => setScreen("menu")} style={{ padding: "10px 20px" }}>← Back</button>
        <button onClick={() => setScreen("game")}
          style={{ padding: "10px 30px", background: "#3b82f6", color: "#fff", border: "none", fontWeight: 700 }}>
          Launch ▶
        </button>
      </div>
    </div>
  );
}
