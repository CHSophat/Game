import { useEffect, useState } from "react";

export function KillCombo({ combo }: { combo: number }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (combo < 2) return;
    setVisible(true);
    const t = setTimeout(() => setVisible(false), 1200);
    return () => clearTimeout(t);
  }, [combo]);
  if (!visible) return null;
  return (
    <div style={{
      position: "absolute", top: "30%", left: "50%", transform: "translateX(-50%)",
      fontSize: 42, fontWeight: 900, color: "#ffcc55", textShadow: "0 0 14px #ff5500",
      pointerEvents: "none",
    }}>
      {combo}x COMBO!
    </div>
  );
}
