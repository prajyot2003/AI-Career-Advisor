import React, { useState } from "react";

export default function AccessibilityBar() {
  const [highContrast, setHighContrast] = useState(false);
  const [fontSize, setFontSize] = useState(16);

  React.useEffect(() => {
    document.body.style.backgroundColor = highContrast ? "#000" : "#fff";
    document.body.style.color = highContrast ? "#fff" : "#000";
    document.body.style.fontSize = `${fontSize}px`;
  }, [highContrast, fontSize]);

  return (
    <div style={{ background: "#ddd", padding: "0.25rem 1rem", textAlign: "right" }}>
      <label>
        <input
          type="checkbox"
          checked={highContrast}
          onChange={() => setHighContrast(!highContrast)}
        />
        High Contrast
      </label>
      <label style={{ marginLeft: "1rem" }}>
        Font Size:
        <select value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))}>
          {[14, 16, 18, 20, 22, 24].map((size) => (
            <option key={size} value={size}>
              {size}px
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
