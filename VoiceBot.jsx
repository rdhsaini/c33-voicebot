"use client";

import { useState, useRef, useEffect } from "react";

const personas = {
  andrea: {
    id: "andrea",
    name: "Andrea",
    emoji: "◈",
    tagline: "Clear. Confident. Unapologetic.",
    traits: ["Free Speech", "Individual Liberty", "Right-Leaning", "Calm & Sharp"],
    primary: "#c8a96e",
    accent: "#e8d5b0",
    glow: "rgba(200, 169, 110, 0.25)",
    bg: "rgba(200, 169, 110, 0.05)",
    border: "rgba(200, 169, 110, 0.2)",
  },
  marcus: {
    id: "marcus",
    name: "Marcus",
    emoji: "◉",
    tagline: "Passionate. Principled. The Earth Speaks.",
    traits: ["Environmentalist", "Left-Leaning", "Dramatic", "Traditional"],
    primary: "#4caf72",
    accent: "#a8d5b5",
    glow: "rgba(76, 175, 114, 0.25)",
    bg: "rgba(76, 175, 114, 0.05)",
    border: "rgba(76, 175, 114, 0.2)",
  },
};

export default function VoiceBot() {
  const [activePersona, setActivePersona] = useState("andrea");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [listening, setListening] = useState(false);
  const [history, setHistory] = useState([]);
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const persona = personas[activePersona];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    setMessages([]);
    setHistory([]);
  }, [activePersona]);

  const speak = (text, personaId) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();

    if (personaId === "andrea") {
      const femaleVoice = voices.find(
        (v) => v.name.includes("Samantha") || v.name.includes("Karen") || (v.lang === "en-US" && v.name.toLowerCase().includes("female"))
      ) || voices.find((v) => v.lang === "en-US");
      if (femaleVoice) utterance.voice = femaleVoice;
      utterance.pitch = 1.1;
      utterance.rate = 0.95;
    } else {
      const maleVoice = voices.find(
        (v) => v.name.includes("Daniel") || v.name.includes("Alex") || (v.lang === "en-US" && v.name.toLowerCase().includes("male"))
      ) || voices.find((v) => v.lang === "en-US");
      if (maleVoice) utterance.voice = maleVoice;
      utterance.pitch = 0.85;
      utterance.rate = 0.88;
    }

    setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition not supported in this browser. Try Chrome.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.onstart = () => setListening(true);
    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setInput(transcript);
      setListening(false);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    recognition.start();
  };

  const sendMessage = async (text) => {
    const userText = text || input.trim();
    if (!userText || loading) return;
    setInput("");
    setLoading(true);

    const userMsg = { role: "user", content: userText, persona: activePersona };
    setMessages((prev) => [...prev, userMsg]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userText,
          personaId: activePersona,
          history,
        }),
      });
      const data = await res.json();
      const botMsg = { role: "assistant", content: data.reply, persona: activePersona };
      setMessages((prev) => [...prev, botMsg]);
      setHistory((prev) => [
        ...prev,
        { role: "user", content: userText },
        { role: "assistant", content: data.reply },
      ]);
      speak(data.reply, activePersona);
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", content: "Something went wrong.", persona: activePersona }]);
    }
    setLoading(false);
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#07070f",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "40px 20px",
      fontFamily: "'DM Mono', monospace",
    }}>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <div style={{ fontSize: "11px", letterSpacing: "6px", color: "#444", marginBottom: "12px", textTransform: "uppercase" }}>
          Voice Intelligence
        </div>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(28px, 5vw, 48px)",
          fontWeight: 700,
          background: `linear-gradient(135deg, ${persona.primary}, ${persona.accent})`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          transition: "all 0.6s ease",
          marginBottom: "8px",
        }}>
          {persona.name}
        </h1>
        <p style={{ color: "#555", fontSize: "12px", letterSpacing: "2px" }}>{persona.tagline}</p>
      </div>

      {/* Persona Switcher */}
      <div style={{
        display: "flex",
        gap: "16px",
        marginBottom: "40px",
        background: "rgba(255,255,255,0.03)",
        padding: "6px",
        borderRadius: "50px",
        border: "1px solid rgba(255,255,255,0.06)",
      }}>
        {Object.values(personas).map((p) => (
          <button
            key={p.id}
            onClick={() => setActivePersona(p.id)}
            style={{
              padding: "10px 28px",
              borderRadius: "50px",
              border: "none",
              cursor: "pointer",
              fontSize: "12px",
              letterSpacing: "2px",
              fontFamily: "'DM Mono', monospace",
              fontWeight: activePersona === p.id ? "600" : "400",
              background: activePersona === p.id
                ? `linear-gradient(135deg, ${p.primary}22, ${p.primary}44)`
                : "transparent",
              color: activePersona === p.id ? p.primary : "#444",
              border: activePersona === p.id ? `1px solid ${p.primary}66` : "1px solid transparent",
              transition: "all 0.3s ease",
              boxShadow: activePersona === p.id ? `0 0 20px ${p.glow}` : "none",
            }}
          >
            {p.emoji} {p.name.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Trait badges */}
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center", marginBottom: "32px" }}>
        {persona.traits.map((t) => (
          <span key={t} style={{
            padding: "4px 12px",
            borderRadius: "20px",
            fontSize: "10px",
            letterSpacing: "1.5px",
            background: persona.bg,
            color: persona.accent,
            border: `1px solid ${persona.border}`,
          }}>
            {t.toUpperCase()}
          </span>
        ))}
      </div>

      {/* Orb animation */}
      <div style={{
        width: "100px",
        height: "100px",
        borderRadius: "50%",
        background: `radial-gradient(circle, ${persona.primary}33 0%, transparent 70%)`,
        border: `1px solid ${persona.border}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: "40px",
        boxShadow: speaking || listening ? `0 0 60px ${persona.glow}, 0 0 120px ${persona.glow}` : `0 0 30px ${persona.glow}`,
        transition: "all 0.4s ease",
        animation: speaking ? "pulse 1s ease-in-out infinite" : listening ? "pulse 0.6s ease-in-out infinite" : "none",
      }}>
        <span style={{ fontSize: "32px", opacity: 0.8 }}>
          {listening ? "🎤" : speaking ? "🔊" : persona.emoji}
        </span>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #222; border-radius: 2px; }
      `}</style>

      {/* Chat window */}
      <div style={{
        width: "100%",
        maxWidth: "680px",
        height: "340px",
        overflowY: "auto",
        marginBottom: "24px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        padding: "4px 0",
      }}>
        {messages.length === 0 && (
          <div style={{ textAlign: "center", color: "#333", fontSize: "12px", marginTop: "80px", letterSpacing: "2px" }}>
            ASK {persona.name.toUpperCase()} ANYTHING
          </div>
        )}
        {messages.map((msg, i) => {
          const p = personas[msg.persona];
          return (
            <div key={i} style={{
              display: "flex",
              justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
              animation: "fadeUp 0.3s ease",
            }}>
              <div style={{
                maxWidth: "78%",
                padding: "14px 18px",
                borderRadius: msg.role === "user" ? "20px 20px 4px 20px" : "20px 20px 20px 4px",
                background: msg.role === "user"
                  ? "rgba(255,255,255,0.06)"
                  : p.bg,
                border: msg.role === "user"
                  ? "1px solid rgba(255,255,255,0.08)"
                  : `1px solid ${p.border}`,
                color: msg.role === "user" ? "#aaa" : p.accent,
                fontSize: "13px",
                lineHeight: "1.7",
                letterSpacing: "0.3px",
              }}>
                {msg.role === "assistant" && (
                  <div style={{ fontSize: "10px", color: p.primary, letterSpacing: "2px", marginBottom: "6px" }}>
                    {p.name.toUpperCase()}
                  </div>
                )}
                {msg.content}
              </div>
            </div>
          );
        })}
        {loading && (
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <div style={{
              padding: "14px 20px",
              borderRadius: "20px 20px 20px 4px",
              background: persona.bg,
              border: `1px solid ${persona.border}`,
              color: persona.primary,
              fontSize: "18px",
              letterSpacing: "4px",
            }}>
              ···
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div style={{
        width: "100%",
        maxWidth: "680px",
        display: "flex",
        gap: "10px",
        alignItems: "center",
        background: "rgba(255,255,255,0.03)",
        border: `1px solid ${persona.border}`,
        borderRadius: "16px",
        padding: "6px 6px 6px 16px",
        boxShadow: `0 0 40px ${persona.glow}`,
        transition: "box-shadow 0.4s ease",
      }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder={`Speak to ${persona.name}...`}
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            outline: "none",
            color: "#ddd",
            fontSize: "13px",
            fontFamily: "'DM Mono', monospace",
            letterSpacing: "0.5px",
          }}
        />
        <button
          onClick={startListening}
          disabled={listening}
          title="Voice input"
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "10px",
            border: `1px solid ${persona.border}`,
            background: listening ? persona.bg : "transparent",
            color: listening ? persona.primary : "#444",
            cursor: "pointer",
            fontSize: "16px",
            transition: "all 0.2s",
          }}
        >
          🎤
        </button>
        <button
          onClick={() => sendMessage()}
          disabled={loading || !input.trim()}
          style={{
            padding: "10px 20px",
            borderRadius: "10px",
            border: "none",
            background: input.trim() && !loading
              ? `linear-gradient(135deg, ${persona.primary}, ${persona.accent})`
              : "rgba(255,255,255,0.06)",
            color: input.trim() && !loading ? "#07070f" : "#333",
            cursor: input.trim() && !loading ? "pointer" : "not-allowed",
            fontSize: "11px",
            fontFamily: "'DM Mono', monospace",
            fontWeight: "600",
            letterSpacing: "2px",
            transition: "all 0.3s ease",
          }}
        >
          SEND
        </button>
      </div>

      <div style={{ marginTop: "20px", fontSize: "10px", color: "#2a2a2a", letterSpacing: "2px" }}>
        PRESS ENTER TO SEND · 🎤 FOR VOICE
      </div>
    </div>
  );
}
