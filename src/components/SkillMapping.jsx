import React, { useEffect, useState } from "react";
import { getSkillsAnalysis } from "../googleai/vertexApi";

export default function SkillMapping() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch skills mapping and gap analysis from Google Vertex AI backend
  const fetchSkills = async () => {
    setLoading(true);
    const data = await getSkillsAnalysis();
    setSkills(data.skills || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  return (
    <div>
      <h2>Your Skill Map</h2>
      {loading && <p>Loading skills...</p>}
      {!loading && skills.length === 0 && <p>No skill data available yet.</p>}
      <ul>
        {skills.map((skill, idx) => (
          <li key={idx}>
            <strong>{skill.name}</strong>: {skill.level}%
            {skill.recommendation && <span> - {skill.recommendation}</span>}
          </li>
        ))}
      </ul>
      <button onClick={fetchSkills}>Refresh Skill Map</button>
    </div>
  );
}
