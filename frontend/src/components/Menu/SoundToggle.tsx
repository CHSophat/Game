import { useGameStore } from "../../store/gameStore";

export function SoundToggle() {
  const { soundOn, setSoundOn } = useGameStore();
  return (
    <button
      onClick={() => setSoundOn(!soundOn)}
      style={{
        position: "absolute", top: 16, right: 16, padding: "6px 12px",
        background: "transparent", border: "1px solid #555", color: "#ddd", cursor: "pointer",
      }}>
      {soundOn ? "🔊 Sound ON" : "🔇 Sound OFF"}
    </button>
  );
}
