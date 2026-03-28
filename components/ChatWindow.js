"use client";
import { useState, useRef, useEffect } from "react";

const initialMessages = [
  { id: 1, sender: "Riya", text: "Hey! How are you?", time: "9:45 AM" },
  { id: 2, sender: "You", text: "I am good, what about you?", time: "9:46 AM" },
  { id: 3, sender: "Riya", text: "Doing well, thanks!", time: "9:47 AM" },
  { id: 4, sender: "You", text: "Great to hear!", time: "9:48 AM" },
];

const EMOJIS = ["😊", "👍", "❤️", "😢", "😠"];

export default function ChatWindow() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [showEmojis, setShowEmojis] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const isFirst = useRef(true);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (isFirst.current) { isFirst.current = false; return; }
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, {
      id: Date.now(),
      sender: "You",
      text: input.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }]);
    setInput("");
    setShowEmojis(false);
  };

  const pageBg = {
    minHeight: "100vh",
    background: "linear-gradient(135deg,#0f0c29,#302b63,#24243e)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 16px",
  };

  return (
    <div style={pageBg}>

      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <div style={{ width: 46, height: 46, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#f97316,#ef4444)", boxShadow: "0 4px 16px rgba(249,115,22,0.4)" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M21 15C21 16.1 20.1 17 19 17H7L3 21V5C3 3.9 3.9 3 5 3H19C20.1 3 21 3.9 21 5V15Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div>
          <p style={{ fontSize: 22, fontWeight: 700, color: "#fff", lineHeight: 1 }}>ChatApp</p>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 4 }}>Simple Messaging</p>
        </div>
      </div>

      <div style={{ width: "100%", maxWidth: 400, background: "#fff", borderRadius: 24, overflow: "hidden", display: "flex", flexDirection: "column", height: 580, boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}>

        <div style={{ background: "linear-gradient(135deg,#1e1b4b,#312e81)", padding: "14px 20px", display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
          <div style={{ position: "relative", flexShrink: 0 }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="8" r="4" fill="white" />
                <path d="M5 20C5 17.24 8.13 15 12 15C15.87 15 19 17.24 19 20" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <span style={{ position: "absolute", bottom: 1, right: 1, width: 10, height: 10, background: "#4ade80", border: "2px solid #1e1b4b", borderRadius: "50%", display: "block" }} />
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ color: "#fff", fontWeight: 600, fontSize: 14, lineHeight: 1 }}>Riya</p>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, marginTop: 4 }}>Online</p>
          </div>
          <div style={{ position: "relative" }} onMouseEnter={() => setShowTooltip(true)} onMouseLeave={() => setShowTooltip(false)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ opacity: 0.6, cursor: "pointer" }}>
              <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="1.8" />
              <path d="M12 11V16" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="12" cy="8" r="1" fill="white" />
            </svg>
            {showTooltip && (
              <div style={{ position: "absolute", right: 0, top: 26, background: "#1e1b4b", color: "#fff", fontSize: 12, padding: "6px 12px", borderRadius: 8, whiteSpace: "nowrap", boxShadow: "0 4px 16px rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.15)", zIndex: 20 }}>
                ChatApp - Simple Messaging
              </div>
            )}
          </div>
        </div>

        <div style={{ flex: 1, overflowY: "auto", background: "#f8f7ff", padding: "20px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
          {messages.map((msg) => {
            const isMe = msg.sender === "You";
            return (
              <div key={msg.id} style={{ display: "flex", justifyContent: isMe ? "flex-end" : "flex-start" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: isMe ? "flex-end" : "flex-start", maxWidth: "72%" }}>
                  <div style={{
                    padding: "10px 14px",
                    borderRadius: isMe ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                    background: isMe ? "linear-gradient(135deg,#059669,#10b981)" : "#ffffff",
                    color: isMe ? "#fff" : "#1e293b",
                    fontSize: 14,
                    lineHeight: 1.5,
                    wordBreak: "break-word",
                    border: isMe ? "none" : "1px solid #e2e8f0",
                    boxShadow: isMe ? "0 2px 10px rgba(16,185,129,0.3)" : "0 1px 4px rgba(0,0,0,0.07)",
                  }}>
                    {msg.text}
                  </div>
                  <span style={{ fontSize: 11, color: "#94a3b8", marginTop: 4 }}>{msg.time}</span>
                </div>
              </div>
            );
          })}
          <div ref={bottomRef} />
        </div>

        <div style={{ position: "relative", background: "#fff", borderTop: "1px solid #ede9fe", padding: "12px 16px", display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
          {showEmojis && (
            <div style={{ position: "absolute", bottom: 68, left: 16, background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, padding: "10px 14px", display: "flex", gap: 10, boxShadow: "0 4px 20px rgba(0,0,0,0.12)", zIndex: 10 }}>
              {EMOJIS.map((emoji) => (
                <button key={emoji} onClick={() => { setInput((p) => p + emoji); setShowEmojis(false); }} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 24, lineHeight: 1, padding: 2 }}>
                  {emoji}
                </button>
              ))}
            </div>
          )}
          <button onClick={() => setShowEmojis((p) => !p)} style={{ background: "none", border: "none", cursor: "pointer", color: showEmojis ? "#7c3aed" : "#a78bfa", display: "flex", alignItems: "center", padding: 4, flexShrink: 0 }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
              <path d="M8.5 14.5C9.5 16 14.5 16 15.5 14.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="9.5" cy="10.5" r="1" fill="currentColor" />
              <circle cx="14.5" cy="10.5" r="1" fill="currentColor" />
            </svg>
          </button>
          <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendMessage()} placeholder="Type a message..." style={{ flex: 1, minWidth: 0, background: "#f5f3ff", border: "1px solid #ede9fe", borderRadius: 999, padding: "10px 16px", fontSize: 14, color: "#1e293b", outline: "none" }} />
          <button onClick={sendMessage} disabled={!input.trim()} style={{ flexShrink: 0, width: 40, height: 40, borderRadius: "50%", background: input.trim() ? "linear-gradient(135deg,#065f46,#047857)" : "#6ee7b7", border: "none", cursor: input.trim() ? "pointer" : "not-allowed", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <p style={{ marginTop: 16, fontSize: 12, color: "rgba(255,255,255,0.3)" }}>Simple Chat App</p>

    </div>
  );
}
