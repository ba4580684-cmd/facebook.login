
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AIPage() {
  const router = useRouter();

  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSend = async (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    setLoading(true);
    setReply("");
    setError("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: message.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setReply(data.reply);
      setMessage("");
    } catch (error) {
      console.error(error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="ai-page">

      <nav className="ai-navbar">
        <button
          onClick={() => router.push("/dashboard")}
          className="ai-back-button"
        >
          ← Dashboard
        </button>

        <h1>🤖 AI Assistant</h1>
      </nav>

      <section className="ai-content">

        <div className="ai-card">

          <h2>Ask AI</h2>

          <p>
            Ask anything and get an AI-powered answer.
          </p>

          <form onSubmit={handleSend}>

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your question here..."
              rows={6}
              disabled={loading}
            />

            <button
              type="submit"
              disabled={loading || !message.trim()}
            >
              {loading ? "Thinking..." : "Send 🚀"}
            </button>

          </form>

          {error && (
            <div className="ai-error">
              {error}
            </div>
          )}

          {reply && (
            <div className="ai-response">

              <h3>🤖 AI Response</h3>

              <p>
                {reply}
              </p>

            </div>
          )}

        </div>

      </section>

    </main>
  );
}
