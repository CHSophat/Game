import { useEffect, useState } from "react";
import { Leaderboard as LB } from "../../services/api";
import { useGameStore } from "../../store/gameStore";

interface Row {
  id: string;
  points: number;
  kills: number;
  mode: string;
  survivedSeconds: number;
  player: { username: string; level: number };
}

export function Leaderboard() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const setScreen = useGameStore((s) => s.setScreen);

  useEffect(() => {
    LB.top().then((r) => { setRows(r); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  return (
    <div style={{ padding: 32, maxWidth: 720, margin: "0 auto" }}>
      <h2>Leaderboard</h2>
      {loading ? <p>Loading…</p> : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #444" }}>
              <th align="left">#</th><th align="left">Player</th><th>Mode</th><th>Kills</th><th>Points</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.id} style={{ borderBottom: "1px solid #222" }}>
                <td>{i + 1}</td>
                <td>{r.player.username} <span style={{ opacity: 0.5 }}>lv{r.player.level}</span></td>
                <td align="center">{r.mode}</td>
                <td align="center">{r.kills}</td>
                <td align="center" style={{ color: "#ffcc55" }}>{r.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <button onClick={() => setScreen("menu")} style={{ marginTop: 24, padding: "10px 20px" }}>
        ← Back
      </button>
    </div>
  );
}
