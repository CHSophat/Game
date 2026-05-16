import { useEffect } from "react";
import { useGameStore } from "./store/gameStore";
import { usePlayerStore } from "./store/playerStore";
import { Players } from "./services/api";

import { MainMenu } from "./components/Menu/MainMenu";
import { Settings } from "./components/Menu/Settings";
import { Leaderboard } from "./components/Menu/Leaderboard";
import { JetSelector } from "./components/JetSelection/JetSelector";
import { GameCanvas } from "./components/Game/GameCanvas";

function GameOver() {
  const { finalScore, setScreen } = useGameStore();
  return (
    <div style={{
      width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center",
      flexDirection: "column", background: "linear-gradient(180deg, #0d0d12, #1a1a26)",
    }}>
      <h1 style={{ fontSize: 64, margin: 0, color: "#e24a4a" }}>MISSION END</h1>
      <p style={{ fontSize: 32, color: "#ffcc55" }}>Score: {finalScore}</p>
      <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
        <button onClick={() => setScreen("jet-select")} style={{ padding: "12px 24px", background: "#3b82f6", color: "#fff", border: "none", fontWeight: 700 }}>Play Again</button>
        <button onClick={() => setScreen("menu")} style={{ padding: "12px 24px" }}>Main Menu</button>
      </div>
    </div>
  );
}

function GuestLogin() {
  const setAuth = usePlayerStore((s) => s.setAuth);
  useEffect(() => {
    // No auto-register here — keeps backend optional in dev.
    // The user clicks "Continue as guest" if no token exists.
  }, []);

  async function quickGuest() {
    const username = `pilot_${Math.floor(Math.random() * 100000)}`;
    const email = `${username}@local`;
    const password = "guest_pass";
    try {
      const { token, player } = await (await fetch(
        (import.meta.env.VITE_API_URL || "/api") + "/auth/register",
        { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ username, email, password }) }
      )).json();
      if (token) setAuth(token, player);
    } catch {
      // Offline mode — set fake profile so the game still runs locally.
      setAuth("offline", {
        id: "offline", username, coins: 1000, xp: 0, level: 1,
        unlockedJets: ["F-16", "F-22", "Su-57", "Stealth"], selectedJet: "F-16",
      });
    }
  }

  return (
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", gap: 16,
    }}>
      <h1 style={{ fontSize: 48, color: "#3b82f6" }}>AIRPLANE ATTACK</h1>
      <p style={{ opacity: 0.7 }}>Tap below to start as a guest pilot.</p>
      <button onClick={quickGuest}
        style={{ padding: "14px 36px", background: "#3b82f6", color: "#fff", border: "none", fontSize: 20, fontWeight: 700, cursor: "pointer" }}>
        ▶ Continue as Guest
      </button>
    </div>
  );
}

export function App() {
  const screen = useGameStore((s) => s.screen);
  const { token, profile, setProfile } = usePlayerStore();

  useEffect(() => {
    if (!token || profile) return;
    if (token === "offline") return;
    Players.me().then(setProfile).catch(() => {
      // token invalid — clear it
      usePlayerStore.getState().clear();
    });
  }, [token, profile, setProfile]);

  if (!token) return <GuestLogin />;

  switch (screen) {
    case "menu":        return <MainMenu />;
    case "settings":    return <Settings />;
    case "leaderboard": return <Leaderboard />;
    case "jet-select":  return <JetSelector />;
    case "game":        return <GameCanvas />;
    case "gameover":    return <GameOver />;
    default:            return <MainMenu />;
  }
}
