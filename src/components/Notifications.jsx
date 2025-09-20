import React, { useState, useEffect } from "react";
import { app } from "../firebase/config";
import { getFirestore, collection, query, orderBy, onSnapshot } from "firebase/firestore";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const db = getFirestore(app);
    const q = query(collection(db, "notifications"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const notes = [];
      snapshot.forEach((doc) => notes.push({ id: doc.id, ...doc.data() }));
      setNotifications(notes);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div>
      <h2>Notifications</h2>
      {notifications.length === 0 ? (
        <p>No notifications.</p>
      ) : (
        <ul>
          {notifications.map((note) => (
            <li key={note.id}>
              <strong>{note.title}</strong>: {note.message}
              <br />
              <small>{new Date(note.createdAt.seconds * 1000).toLocaleString()}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
