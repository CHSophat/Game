import { useGameStore } from "../../store/gameStore";
import { SoundToggle } from "./SoundToggle";

export function MainMenu() {
  const { setScreen, setMode } = useGameStore();
  const btn: React.CSSProperties = {
    display: "block", width: 280, margin: "10px auto", padding: "14px",
    fontSize: 18, fontWeight: 700, background: "#1f2937", color: "#fff",
    border: "1px solid #3b82f6", cursor: "pointer", borderRadius: 6,
  };
  return (
    <div style={{
      width: "100%", height: "100%",
      background: "radial-gradient(circle at 50% 30%, #1b2536, #050912 70%)",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
    }}>
      <h1 style={{ fontSize: 52, margin: 0, letterSpacing: 4, color: "#3b82f6" }}>AIRPLANE ATTACK</h1>
      <p style={{ opacity: 0.7, marginBottom: 32 }}>Sky combat, reimagined.</p>
      <button style={btn} onClick={() => { setMode("mission"); setScreen("jet-select"); }}>Mission Mode</button>
      <button style={btn} onClick={() => { setMode("survival"); setScreen("jet-select"); }}>Survival Mode</button>
      <button style={btn} onClick={() => { setMode("pvp"); setScreen("jet-select"); }}>Multiplayer PvP</button>
      <button style={btn} onClick={() => setScreen("leaderboard")}>Leaderboard</button>
      <button style={btn} onClick={() => setScreen("settings")}>Settings</button>
      <SoundToggle/>
      <p style={{ opacity: 0.4, marginTop: 32, fontSize: 12 }}>Press ESC anytime to pause.</p>
    </div>
  );
}
