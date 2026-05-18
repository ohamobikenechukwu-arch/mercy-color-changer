 import { useState } from "react";

const colors = [
  { name: "Sunset Orange", value: "#FF6B35" },
  { name: "Ocean Blue", value: "#1A73E8" },
  { name: "Forest Green", value: "#34A853" },
  { name: "Royal Purple", value: "#7B2FBE" },
  { name: "Hot Pink", value: "#E91E8C" },
  { name: "Golden Yellow", value: "#F9A825" },
  { name: "Teal", value: "#00897B" },
  { name: "Crimson", value: "#D32F2F" },
];

function ColorButton({ color, isActive, onClick }) {
  return (
    <button
      onClick={() => onClick(color)}
      style={{
        backgroundColor: color.value,
        border: isActive ? "4px solid white" : "4px solid transparent",
        outline: isActive ? "3px solid #333" : "none",
        borderRadius: "50%",
        width: "56px",
        height: "56px",
        cursor: "pointer",
        transition: "transform 0.15s ease, outline 0.15s ease",
        transform: isActive ? "scale(1.2)" : "scale(1)",
        boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
      }}
      title={color.name}
      aria-label={color.name}
      aria-pressed={isActive}
    />
  );
}

function ColorPanel({ colors, activeColor, onColorChange }) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "12px",
        justifyContent: "center",
        padding: "24px",
        backgroundColor: "rgba(255,255,255,0.15)",
        borderRadius: "20px",
        backdropFilter: "blur(12px)",
        marginBottom: "24px",
      }}
    >
      {colors.map((color) => (
        <ColorButton
          key={color.value}
          color={color}
          isActive={activeColor.value === color.value}
          onClick={onColorChange}
        />
      ))}
    </div>
  );
}

function ColorDisplay({ color }) {
  return (
    <div
      style={{
        backgroundColor: "rgba(255,255,255,0.2)",
        borderRadius: "16px",
        padding: "20px 36px",
        backdropFilter: "blur(8px)",
        textAlign: "center",
      }}
    >
      <p style={{ color: "white", fontSize: "13px", margin: "0 0 4px", opacity: 0.8, letterSpacing: "0.08em", textTransform: "uppercase" }}>
        Current Color
      </p>
      <p style={{ color: "white", fontSize: "28px", fontWeight: "700", margin: "0 0 4px" }}>
        {color.name}
      </p>
      <p style={{ color: "white", fontSize: "14px", margin: 0, fontFamily: "monospace", opacity: 0.85 }}>
        {color.value}
      </p>
    </div>
  );
}

export default function App() {
  const [activeColor, setActiveColor] = useState(colors[0]);
  const [history, setHistory] = useState([colors[0]]);

  const handleColorChange = (color) => {
    setActiveColor(color);
    setHistory((prev) => [color, ...prev.slice(0, 4)]);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: activeColor.value,
        transition: "background-color 0.5s ease",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Segoe UI', sans-serif",
        padding: "24px",
      }}
    >
      <h1
        style={{
          color: "white",
          fontSize: "clamp(28px, 5vw, 48px)",
          fontWeight: "800",
          marginBottom: "8px",
          textShadow: "0 2px 12px rgba(0,0,0,0.3)",
          letterSpacing: "-0.02em",
        }}
      >
        Mercy Colour Changer
      </h1>

      <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: "32px", fontSize: "15px" }}>
        Pick a color to change the background
      </p>

      <ColorPanel
        colors={colors}
        activeColor={activeColor}
        onColorChange={handleColorChange}
      />

      <ColorDisplay color={activeColor} />

      <div style={{ marginTop: "24px", textAlign: "center" }}>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "12px", marginBottom: "10px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
          Recent
        </p>
        <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
          {history.map((c, i) => (
            <div
              key={i}
              onClick={() => handleColorChange(c)}
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "50%",
                backgroundColor: c.value,
                border: "2px solid rgba(255,255,255,0.6)",
                cursor: "pointer",
                opacity: 1 - i * 0.15,
                transition: "transform 0.15s",
              }}
              title={c.name}
            />
          ))}
        </div>
      </div>
    </div>
  );
}