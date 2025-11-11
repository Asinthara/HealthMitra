import React, { useState } from "react";
import axios from "axios";

function AiTipsPage() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setResponse("");

    try {
      // ✅ IMPORTANT: point to your backend route
      const res = await axios.post("http://localhost:5000/api/ai", { prompt });

      setResponse(res.data.text);
    } catch (err) {
      console.error("❌ Frontend Error:", err);
      setResponse("❌ Error fetching AI response. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold text-blue-700 mb-6">🤖 AI Tips Assistant</h1>

      <div className="w-full max-w-lg bg-white rounded-xl shadow-md p-6">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask for any health-related suggestion..."
          className="w-full border border-gray-300 rounded-md p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          rows={4}
        />

        <button
          onClick={handleAsk}
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          {loading ? "Thinking..." : "Ask AI"}
        </button>

        {response && (
          <div className="mt-4 p-4 bg-gray-100 rounded-md text-gray-800">
            <strong>AI Response:</strong> {response}
          </div>
        )}
      </div>
    </div>
  );
}

export default AiTipsPage;
