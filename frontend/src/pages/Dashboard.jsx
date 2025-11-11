import React from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-blue-50 flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold text-blue-700 mb-8">
        Welcome to Health Mitra Dashboard
      </h1>

      <div className="grid grid-cols-2 gap-6">
        <button
          onClick={() => navigate("/children")}
          className="bg-blue-500 text-white px-6 py-3 rounded-xl shadow-md hover:bg-blue-600 transition"
        >
          👶 Manage Children
        </button>

        <button
          onClick={() => navigate("/women")}
          className="bg-pink-500 text-white px-6 py-3 rounded-xl shadow-md hover:bg-pink-600 transition"
        >
          🤰 Manage Pregnant Women
        </button>

        <button
          onClick={() => navigate("/reminders")}
          className="bg-green-500 text-white px-6 py-3 rounded-xl shadow-md hover:bg-green-600 transition"
        >
          ⏰ Send Reminders
        </button>

        <button
          onClick={() => navigate("/checklists")}
          className="bg-purple-500 text-white px-6 py-3 rounded-xl shadow-md hover:bg-purple-600 transition"
        >
          ✅ Checklists
        </button>

        {/* 🆕 Emergency Contacts Button */}
        <button
          onClick={() => navigate("/emergency")}
          className="bg-red-500 text-white px-6 py-3 rounded-xl shadow-md hover:bg-red-600 transition"
        >
          🚨 Emergency Contacts
        </button>

        {/* 🧠 AI Tips Button */}
        <button
          onClick={() => navigate("/ai-tips")}
          className="bg-yellow-500 text-white px-6 py-3 rounded-xl shadow-md hover:bg-yellow-600 transition"
        >
          🤖 AI Health Tips
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
