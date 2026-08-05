export default function Drum({ drumKey, isPressed, handleDrumPress }) {
  return (
    <button
      className={`drum ${drumKey} ${isPressed ? "pressed" : ""}`}
      onClick={() => handleDrumPress(drumKey)}
    >
      {drumKey}
    </button>
  );
}
