import React, { useState } from "react";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "Hindi" },
  { code: "hn", label: "Hinglish" },
  { code: "ta", label: "Tamil" },
];

export default function LocalizationBar() {
  const [language, setLanguage] = useState("en");

  // Implement actual i18n logic here using react-i18next or similar
  const handleLanguageChange = (e) => {
    setLanguage(e.target.value);
    // Update app language context or reload translations
    alert(`Language switched to: ${e.target.value}`);
  };

  return (
    <div style={{ background: "#eee", padding: "0.25rem 1rem", textAlign: "right" }}>
      <label htmlFor="language-select">Language: </label>
      <select id="language-select" value={language} onChange={handleLanguageChange}>
        {LANGUAGES.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.label}
          </option>
        ))}
      </select>
    </div>
  );
}
