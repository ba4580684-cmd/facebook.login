
 
"use client";

import { useState } from "react";

export default function ChatPage() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!message.trim() || loading) return;

    setLoading(true);
    setReply("");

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
        throw new Error(data.error || "Something went wrong");
      }

      setReply(data.reply);
    } catch (error) {
      console.error(error);
      setReply("AI se response nahi mil saka.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-5">

      <div className="w-full max-w-2xl rounded-3xl bg-white p-8 text-center shadow-2xl">

        {/* Heading */}
        <h1 className="mb-2 text-3xl font-bold text-gray-800">
          🤖 AI Assistant
        </h1>

        <p className="mb-7 text-gray-500">
          Search anything with AI
        </p>

        {/* Search Box */}
        <div className="flex flex-col gap-3 sm:flex-row">

          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
            placeholder="Search something..."
            disabled={loading}
            className="flex-1 rounded-xl border-2 border-gray-200 px-5 py-4 text-center text-gray-800 outline-none transition focus:border-purple-500"
          />

          <button
            onClick={handleSearch}
            disabled={loading || !message.trim()}
            className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-7 py-4 font-bold text-white transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Searching..." : "Search 🔍"}
          </button>

        </div>

        {/* Result Box */}
        <div className="mt-7 min-h-[160px] rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 p-6">

          {loading ? (
            <p className="text-purple-600">
              Searching... 🔎
            </p>
          ) : reply ? (
            <p className="whitespace-pre-wrap text-left leading-7 text-gray-700">
              {reply}
            </p>
          ) : (
            <p className="pt-8 text-gray-400">
              Your AI result will appear here...
            </p>
          )}

        </div>

        {/* Back */}
        <button
          onClick={() => window.history.back()}
          className="mt-6 rounded-xl bg-gray-100 px-5 py-3 font-medium text-gray-600 transition hover:bg-gray-200"
        >
          ← Back to Dashboard
        </button>

      </div>

    </main>
  );
}
