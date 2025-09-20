import React from "react";
import { NavLink } from "react-router-dom";

export default function Navigation() {
  return (
    <nav className="nav-bar" style={{ background: "#fafafa", padding: "1rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
      <NavLink to="/" style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })}>Dashboard</NavLink>
      <NavLink to="/onboarding" style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })}>Onboarding</NavLink>
      <NavLink to="/profile" style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })}>Profile</NavLink>
      <NavLink to="/assessment" style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })}>Assessment</NavLink>
      <NavLink to="/skills" style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })}>Skills Mapping</NavLink>
      <NavLink to="/career" style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })}>Career Path</NavLink>
      <NavLink to="/chatbot" style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })}>Chatbot</NavLink>
      <NavLink to="/analytics" style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })}>Analytics</NavLink>
      <NavLink to="/credentials" style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })}>Credentials</NavLink>
      <NavLink to="/notifications" style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })}>Notifications</NavLink>
      <NavLink to="/resume" style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })}>Resume Builder</NavLink>
      <NavLink to="/settings" style={({ isActive }) => ({ fontWeight: isActive ? "bold" : "normal" })}>Settings</NavLink>
    </nav>
  );
}
