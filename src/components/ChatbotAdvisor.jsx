import React, { useState, useEffect, useRef } from "react";
import { sendGeminiMessage } from "../googleai/geminiApi";

export default function ChatbotAdvisor() {
  const [messages, setMessages] = useState([
    { sender: "ai", text: "Hello! I'm your AI Career Advisor. How can I assist you today?" }
  ]);
  const [input, setInput] = useState("");
  const messageEndRef = useRef(null);

  // Scroll chat to bottom on new messages
  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Send user message and get AI response via Gemini API
  const handleSendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { sender: "user", text: input.trim() };
    setMessages((msgs) => [...msgs, userMsg]);
    
    setInput("");
    try {
      const reply = await sendGeminiMessage(input.trim());
      const aiMsg = { sender: "ai", text: reply };
      setMessages((msgs) => [...msgs, aiMsg]);
    } catch (error) {
      setMessages((msgs) => [...msgs, { sender: "ai", text: "Sorry, I couldn't process that message." }]);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="chatbot-container" style={{ maxWidth: 600, margin: "auto", padding: 20 }}>
      <h2>AI Career Chatbot</h2>
      <div className="chat-window" style={{ border: "1px solid #ccc", borderRadius: 8, padding: 10, height: 400, overflowY: "auto", background: "#f9f9f9" }}>
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              textAlign: msg.sender === "user" ? "right" : "left",
              marginBottom: "0.5rem",
            }}
          >
            <span 
              style={{
                display: "inline-block",
                padding: "8px 12px",
                borderRadius: 12,
                backgroundColor: msg.sender === 'user' ? '#2a6ae2' : '#e0e0e0',
                color: msg.sender === 'user' ? '#fff' : '#000',
                maxWidth: "80%",
                whiteSpace: "pre-wrap",
              }}>
              {msg.text}
            </span>
          </div>
        ))}
        <div ref={messageEndRef} />
      </div>
      <textarea
        placeholder="Ask me about careers, skills, or growth paths. Press Enter to send."
        rows={3}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyPress}
        style={{ width: "100%", resize: "none", marginTop: 10 }}
      />
      <button onClick={handleSendMessage} disabled={!input.trim()} style={{ marginTop: 10 }}>
        Send
      </button>
    </div>
  );
}
