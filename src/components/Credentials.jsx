import React, { useEffect, useState } from "react";

export default function Credentials() {
  const [credentials, setCredentials] = useState([]);

  // Mock fetching blockchain-verified credentials
  useEffect(() => {
    // Replace with real call to Google Cloud or Firebase backend
    const mockCreds = [
      { id: 1, title: "Google Cloud Certified - Data Engineer", issuer: "Google", date: "2025-08-01" },
      { id: 2, title: "AI Ethics Certificate", issuer: "AI Institute", date: "2025-06-15" },
      { id: 3, title: "Machine Learning Masterclass", issuer: "Coursera", date: "2025-07-10" },
    ];
    setCredentials(mockCreds);
  }, []);

  return (
    <div>
      <h2>Credentials</h2>
      {credentials.length === 0 ? <p>No credentials found.</p> : (
        <ul>
          {credentials.map((cred) => (
            <li key={cred.id}>
              <strong>{cred.title}</strong> by {cred.issuer} - <em>{cred.date}</em>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
