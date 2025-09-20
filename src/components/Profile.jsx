import React, { useEffect, useState } from "react";
import { app } from "../firebase/config";
import { getAuth } from "firebase/auth";
import { getFirestore, doc, onSnapshot } from "firebase/firestore";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const auth = getAuth(app);
    const db = getFirestore(app);

    if (!auth.currentUser) {
      setLoading(false);
      return;
    }

    const profileRef = doc(db, "profiles", auth.currentUser.uid);

    const unsubscribe = onSnapshot(profileRef, (docSnap) => {
      if (docSnap.exists()) {
        setProfile(docSnap.data());
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) return <p>Loading profile...</p>;
  if (!profile) return <p>No profile found. Please complete onboarding.</p>;

  return (
    <div>
      <h2>Your Profile</h2>
      <pre style={{ background: "#f5f5f5", padding: "8px" }}>{JSON.stringify(profile, null, 2)}</pre>
    </div>
  );
}
