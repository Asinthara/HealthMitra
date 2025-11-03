import React, { useState } from "react";
import axios from "axios";
import BackButton from "../components/BackButton";
const AiTipsPage = () => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!question.trim()) return;
    setLoading(true);
    setAnswer("");
    try {
      const res = await axios.post("http://localhost:5000/api/ai-tips", { question });
      setAnswer(res.data.answer || "No answer received");
    } catch (err) {
      console.error("AI Tips Error:", err);
      setAnswer("Error getting AI response.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-blue-300 flex flex-col items-center py-10">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-96">
        <h1 className="text-2xl font-bold text-center mb-4 text-blue-700">AI Health Assistant 🤖</h1>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a health-related question..."
          className="w-full border p-3 rounded mb-4"
          rows={4}
        ></textarea>
        <button
          onClick={handleAsk}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          {loading ? "Thinking..." : "Ask AI"}
        </button>
        {answer && (
          <div className="mt-4 p-3 border rounded bg-gray-50 text-gray-700 whitespace-pre-wrap">
            {answer}
          </div>
        )}
      </div>
      <BackButton />

    </div>
  );
};

export default AiTipsPage;
