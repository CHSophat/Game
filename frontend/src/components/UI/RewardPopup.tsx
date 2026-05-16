import { useEffect, useState } from "react";

export interface RewardEvent { id: number; text: string }

export function RewardPopup({ events }: { events: RewardEvent[] }) {
  const [visible, setVisible] = useState<RewardEvent[]>([]);
  useEffect(() => {
    setVisible(events.slice(-3));
    if (events.length === 0) return;
    const t = setTimeout(() => setVisible((cur) => cur.slice(1)), 1800);
    return () => clearTimeout(t);
  }, [events]);
  return (
    <div style={{ position: "absolute", top: "10%", left: "50%", transform: "translateX(-50%)" }}>
      {visible.map((e) => (
        <div key={e.id} style={{
          background: "rgba(0,0,0,0.6)", padding: "8px 16px", margin: "4px 0",
          borderLeft: "4px solid #ffcc55", color: "#ffcc55", fontWeight: 600,
        }}>
          {e.text}
        </div>
      ))}
    </div>
  );
}
