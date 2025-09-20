import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Onboarding from "./components/Onboarding";
import Profile from "./components/Profile";
import SkillAssessment from "./components/SkillAssessment";
import SkillMapping from "./components/SkillMapping";
import CareerRecommendation from "./components/CareerRecommendation";
import ChatbotAdvisor from "./components/ChatbotAdvisor";
import Dashboard from "./components/Dashboard";
import Analytics from "./components/Analytics";
import Credentials from "./components/Credentials";
import Notifications from "./components/Notifications";
import ResumeBuilder from "./components/ResumeBuilder";
import LocalizationBar from "./components/LocalizationBar";
import AccessibilityBar from "./components/AccessibilityBar";
import Settings from "./components/Settings";
import "./styles/app.css";

export default function App() {
  return (
    <BrowserRouter>
      <LocalizationBar />
      <AccessibilityBar />
      <Navigation />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/assessment" element={<SkillAssessment />} />
        <Route path="/skills" element={<SkillMapping />} />
        <Route path="/career" element={<CareerRecommendation />} />
        <Route path="/chatbot" element={<ChatbotAdvisor />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/credentials" element={<Credentials />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/resume" element={<ResumeBuilder />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  );
}
