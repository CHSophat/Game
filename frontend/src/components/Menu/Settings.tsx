import { useGameStore } from "../../store/gameStore";

export function Settings() {
  const { soundOn, musicOn, setSoundOn, setMusicOn, setScreen } = useGameStore();
  return (
    <div style={{ padding: 32, maxWidth: 480, margin: "0 auto" }}>
      <h2>Settings</h2>
      <label style={{ display: "block", margin: "12px 0" }}>
        <input type="checkbox" checked={soundOn} onChange={(e) => setSoundOn(e.target.checked)} />
        {" "}Sound effects
      </label>
      <label style={{ display: "block", margin: "12px 0" }}>
        <input type="checkbox" checked={musicOn} onChange={(e) => setMusicOn(e.target.checked)} />
        {" "}Background music
      </label>
      <button onClick={() => setScreen("menu")}
        style={{ marginTop: 24, padding: "10px 20px", cursor: "pointer" }}>
        ← Back
      </button>
    </div>
  );
}
