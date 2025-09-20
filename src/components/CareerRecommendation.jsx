import React, { useState } from "react";
import { getCareerRecommendations } from "../googleai/vertexApi";

export default function CareerRecommendation() {
  const [interests, setInterests] = useState("");
  const [profileData, setProfileData] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  // Submit interests and profile info to Vertex AI for career suggestions
  const handleGetRecommendations = async () => {
    setLoading(true);
    try {
      const payload = {
        interests,
        profileData,
      };
      const res = await getCareerRecommendations(JSON.stringify(payload));
      setResults(res);
    } catch (err) {
      setResults({ error: err.message });
    }
    setLoading(false);
  };

  return (
    <div>
      <h2>Personalized Career Recommendations</h2>
      <p>Enter your interests & profile highlights to get AI-driven career suggestions.</p>
      <textarea
        placeholder="Enter your interests (e.g., AI, healthcare, programming)..."
        value={interests}
        onChange={(e) => setInterests(e.target.value)}
        rows={3}
        style={{ width: "100%" }}
      />
      <textarea
        placeholder="Additional profile info you want considered..."
        value={profileData}
        onChange={(e) => setProfileData(e.target.value)}
        rows={5}
        style={{ width: "100%", marginTop: "1rem" }}
      />
      <button onClick={handleGetRecommendations} disabled={loading || !interests.trim()}>
        {loading ? "Loading..." : "Get Recommendations"}
      </button>

      {results && (
        <div style={{ marginTop: "1rem" }}>
          {results.error && <p style={{ color: "red" }}>Error: {results.error}</p>}
          {results.careers ? (
            <ul>
              {results.careers.map((career, idx) => (
                <li key={idx}>
                  <h3>{career.title}</h3>
                  <p><strong>Salary Range:</strong> {career.salaryRange}</p>
                  <p><strong>Growth Outlook:</strong> {career.growthOutlook}</p>
                  <p><strong>Required Skills:</strong> {career.skills.join(", ")}</p>
                  <p>{career.description}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p>No recommendations available. Try refining your interests.</p>
          )}
        </div>
      )}
    </div>
  );
}
