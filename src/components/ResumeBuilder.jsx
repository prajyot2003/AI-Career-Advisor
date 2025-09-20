import React, { useState, useEffect, useRef } from "react";
import { app } from "../firebase/config";
import { getAuth } from "firebase/auth";
import { getFirestore, doc, getDoc } from "firebase/firestore";
import { useReactToPrint } from "react-to-print";

export default function ResumeBuilder() {
  const [profile, setProfile] = useState(null);
  const [skills, setSkills] = useState([]);
  const [customSummary, setCustomSummary] = useState("");
  const resumeRef = useRef();

  useEffect(() => {
    async function fetchData() {
      const auth = getAuth(app);
      const db = getFirestore(app);
      if (auth.currentUser) {
        const profileSnap = await getDoc(doc(db, "profiles", auth.currentUser.uid));
        const skillsSnap = await getDoc(doc(db, "skills", auth.currentUser.uid)); // Assuming skills stored here
        if (profileSnap.exists()) setProfile(profileSnap.data());
        if (skillsSnap.exists()) setSkills(skillsSnap.data().skills || []);
      }
    }
    fetchData();
  }, []);

  const handlePrint = useReactToPrint({
    content: () => resumeRef.current,
  });

  if (!profile) return <div>Loading profile data for resume...</div>;

  return (
    <div style={{ padding: "1rem", maxWidth: 800, margin: "auto" }}>
      <h2>Resume Builder</h2>

      <label>
        Customize Summary or Objective:
        <textarea
          rows={4}
          value={customSummary}
          onChange={(e) => setCustomSummary(e.target.value)}
          placeholder="Write a brief career summary or objective"
          style={{ width: "100%", marginBottom: "1rem" }}
        />
      </label>

      <div ref={resumeRef} style={{ border: "1px solid #ccc", padding: "1rem", marginBottom: "1rem" }}>
        <h1>{profile.name}</h1>
        <p><strong>Location:</strong> {profile.location}</p>
        <p><strong>Email:</strong> {profile.email}</p>
        <h3>Summary</h3>
        <p>{customSummary || "A motivated professional seeking to leverage skills in..."}</p>
        <h3>Skills</h3>
        <ul>
          {skills.map((skill, i) => (<li key={i}>{skill.name || skill}</li>))}
        </ul>
        <h3>Education</h3>
        <p>{profile.education || "Details not provided."}</p>
        {/* Add more sections like Projects, Work Experience, Certifications as needed */}
      </div>

      <button onClick={handlePrint} style={{ padding: "0.5rem 1rem" }}>
        Download as PDF / Print
      </button>
    </div>
  );
}
