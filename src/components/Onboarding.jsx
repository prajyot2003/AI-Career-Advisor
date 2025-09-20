import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { app } from "../firebase/config";
import { getAuth, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    gender: "",
    location: "",
    languages: [],
    interests: [],
    education: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Handles form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handles checkboxes for languages and interests
  const handleArrayChange = (e, key) => {
    const value = e.target.value;
    setForm(prev => {
      const arr = prev[key];
      if (arr.includes(value)) {
        return { ...prev, [key]: arr.filter(lang => lang !== value) };
      } else {
        return { ...prev, [key]: [...arr, value] };
      }
    });
  };

  // Submit registration/profile
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const auth = getAuth(app);
      const db = getFirestore(app);
      const userCred = await createUserWithEmailAndPassword(auth, form.email, form.password);
      await updateProfile(userCred.user, { displayName: form.name });
      await setDoc(doc(db, "profiles", userCred.user.uid), {
        ...form,
        uid: userCred.user.uid,
        createdAt: new Date()
      });
      navigate("/profile");
    } catch (e) {
      setError(e.message);
    }
  };

  // Steps for onboarding wizard
  const steps = [
    <>
      <h2>Welcome! Let’s get started.</h2>
      <label>Name: <input name="name" onChange={handleChange} value={form.name} required /></label>
      <label>Email: <input name="email" type="email" onChange={handleChange} value={form.email} required /></label>
      <label>Password: <input name="password" type="password" onChange={handleChange} value={form.password} required /></label>
      <button onClick={() => setStep(1)} disabled={!form.name || !form.email || !form.password}>Next</button>
    </>,
    <>
      <h2>Basic Profile</h2>
      <label>Age: <input name="age" type="number" min="12" max="50" onChange={handleChange} value={form.age} required /></label>
      <label>Gender:
        <select name="gender" onChange={handleChange} value={form.gender}>
          <option value="">Select</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
      </label>
      <label>Location: <input name="location" onChange={handleChange} value={form.location} required /></label>
      <button onClick={() => setStep(2)} disabled={!form.age || !form.gender || !form.location}>Next</button>
    </>,
    <>
      <h2>Education & Interests</h2>
      <label>Highest Qualification:
        <select name="education" onChange={handleChange} value={form.education}>
          <option value="">Select</option>
          <option value="10th">10th</option>
          <option value="12th">12th</option>
          <option value="diploma">Diploma</option>
          <option value="bachelor">Bachelor's</option>
          <option value="master">Master's</option>
          <option value="phd">PhD</option>
        </select>
      </label>
      <div>
        Languages:<br/>
        {["English", "Hindi", "Tamil", "Bengali"].map(lang => (
          <label key={lang}>
            <input type="checkbox" checked={form.languages.includes(lang)} value={lang} onChange={e => handleArrayChange(e, "languages")} />
            {lang}
          </label>
        ))}
      </div>
      <div>
        Academic Interests:<br/>
        {["Science", "Arts", "Commerce", "Technology", "Medical"].map(interest => (
          <label key={interest}>
            <input type="checkbox" checked={form.interests.includes(interest)} value={interest} onChange={e => handleArrayChange(e, "interests")} />
            {interest}
          </label>
        ))}
      </div>
      <button onClick={() => setStep(3)} disabled={!form.education}>Next</button>
    </>,
    <>
      <h2>Confirm Details</h2>
      <pre style={{ background: "#f5f5f5", padding: "8px" }}>{JSON.stringify(form, null, 2)}</pre>
      {error && <div style={{color: "red"}}>{error}</div>}
      <button type="submit" onClick={handleSubmit}>Submit</button>
    </>
  ];

  return (
    <form className="onboarding-form" onSubmit={(e) => e.preventDefault()}>
      {steps[step]}
      {step > 0 && step < steps.length - 1 && <button type="button" onClick={() => setStep(step - 1)}>Back</button>}
    </form>
  );
}
