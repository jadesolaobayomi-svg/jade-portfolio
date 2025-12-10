// components/AICareerAdvisor.jsx
"use client";

import { useState } from "react";

export default function AICareerAdvisor() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);

  const handleAnalyze = (e) => {
    e.preventDefault();

    if (!input.trim()) {
      setResult({
        title: "Please tell me about your skills 🧠",
        summary:
          "Try listing a few skills, interests, or classes you enjoy so I can suggest some roles.",
        suggestions: [],
      });
      return;
    }

    const text = input.toLowerCase();
    const suggestions = [];

    if (text.includes("ui") || text.includes("design") || text.includes("figma")) {
      suggestions.push("UI/UX Designer", "Product Designer");
    }
    if (text.includes("javascript") || text.includes("react") || text.includes("frontend")) {
      suggestions.push("Front-End Developer", "Web Developer");
    }
    if (text.includes("python") || text.includes("data") || text.includes("ml")) {
      suggestions.push("Data Analyst", "ML Engineer (entry-level)");
    }
    if (text.includes("support") || text.includes("help desk") || text.includes("customer")) {
      suggestions.push("IT Support Specialist", "Help Desk Technician");
    }
    if (text.includes("security") || text.includes("cyber")) {
      suggestions.push("Cybersecurity Analyst (entry-level)", "SOC Analyst");
    }

    if (suggestions.length === 0) {
      suggestions.push(
        "Technology Generalist",
        "IT Intern",
        "Junior Business Analyst"
      );
    }

    setResult({
      title: "AI Career Helper result ✨",
      summary:
        "Based on what you wrote, here are some roles that might fit your strengths and interests. This is a simple rule-based AI, but it gives useful ideas.",
      suggestions: Array.from(new Set(suggestions)),
    });
  };

  return (
    <section className="ai-card">
      <h2 className="section-title">AI Career Helper</h2>
      <p className="section-subtitle">
        Describe your skills, classes you enjoy, or what you like doing in tech.  
        My mini AI engine will suggest some roles you might explore.
      </p>

      <form onSubmit={handleAnalyze} className="ai-form">
        <textarea
          className="ai-textarea"
          placeholder="Example: I like front-end, React, UI design, and helping people solve tech problems..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={4}
        />
        <button type="submit" className="btn-primary">
          Analyze my strengths
        </button>
      </form>

      {result && (
        <div className="ai-result">
          <h3>{result.title}</h3>
          <p>{result.summary}</p>
          {result.suggestions.length > 0 && (
            <ul className="ai-list">
              {result.suggestions.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
