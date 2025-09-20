import React, { useState } from "react";

export default function Settings() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [language, setLanguage] = useState("en");
  const [privacyMode, setPrivacyMode] = useState(false);

  const handleSave = () => {
    alert("Settings saved (this is a placeholder). Implement persistent storage yourself.");
  };

  return (
    <div style={{ padding: "1rem", maxWidth: 600, margin: "auto" }}>
      <h2>Settings</h2>
      <label style={{ display: "block", marginBottom: 8 }}>
        <input
          type="checkbox"
          checked={notificationsEnabled}
          onChange={() => setNotificationsEnabled(!notificationsEnabled)}
        />
        Enable notifications
      </label>

      <label style={{ display: "block", marginBottom: 8 }}>
        Language:
        <select value={language} onChange={e => setLanguage(e.target.value)} style={{ marginLeft: 8 }}>
          <option value="en">English</option>
          <option value="hi">Hindi</option>
          <option value="hn">Hinglish</option>
          <option value="ta">Tamil</option>
        </select>
      </label>

      <label style={{ display: "block", marginBottom: 8 }}>
        <input
          type="checkbox"
          checked={privacyMode}
          onChange={() => setPrivacyMode(!privacyMode)}
        />
        Privacy mode (anonymize data)
      </label>

      <button onClick={handleSave}>Save Settings</button>
    </div>
  )
}
