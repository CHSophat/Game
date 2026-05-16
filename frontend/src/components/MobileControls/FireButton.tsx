export function FireButton({ label, color, onPress, bottom, right }: {
  label: string;
  color: string;
  onPress: () => void;
  bottom: number;
  right: number;
}) {
  return (
    <button
      onTouchStart={onPress}
      onMouseDown={onPress}
      style={{
        position: "absolute", bottom, right,
        width: 80, height: 80, borderRadius: "50%",
        background: color, color: "#fff", fontWeight: 800, fontSize: 14,
        border: "2px solid rgba(255,255,255,0.6)", touchAction: "manipulation",
      }}>
      {label}
    </button>
  );
}
