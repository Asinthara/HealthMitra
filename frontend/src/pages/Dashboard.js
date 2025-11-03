import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ women: 0, children: 0, reminders: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/stats");
        setStats(res.data);
      } catch (err) {
        console.error("Error fetching stats:", err);
      }
    };
    fetchStats();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-200 flex flex-col items-center p-10">
      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        Health Mitra Dashboard 🩺
      </h1>

      {/* Analytics Cards */}
      <div className="grid md:grid-cols-3 gap-6 w-full max-w-4xl mb-8">
        <div className="bg-white shadow-md rounded-xl p-6 text-center">
          <h2 className="text-xl font-semibold text-pink-600">Pregnant Women</h2>
          <p className="text-3xl font-bold mt-2">{stats.women}</p>
        </div>
        <div className="bg-white shadow-md rounded-xl p-6 text-center">
          <h2 className="text-xl font-semibold text-green-600">Children</h2>
          <p className="text-3xl font-bold mt-2">{stats.children}</p>
        </div>
        <div className="bg-white shadow-md rounded-xl p-6 text-center">
          <h2 className="text-xl font-semibold text-blue-600">Reminders Sent</h2>
          <p className="text-3xl font-bold mt-2">{stats.reminders}</p>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex flex-wrap gap-4 justify-center">
        <button
          onClick={() => navigate("/children")}
          className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition"
        >
          👶 Children
        </button>
        <button
          onClick={() => navigate("/women")}
          className="bg-pink-500 text-white px-6 py-2 rounded-lg hover:bg-pink-600 transition"
        >
          👩‍🍼 Women
        </button>
        <button
          onClick={() => navigate("/reminders")}
          className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          💬 Send Reminder
        </button>
        <button
          onClick={() => navigate("/aitips")}
          className="bg-purple-500 text-white px-6 py-2 rounded-lg hover:bg-purple-600 transition"
        >
          🤖 AI Health Tips
        </button>
        <button
          onClick={() => navigate("/emergency")}
          className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition"
        >
          🚨 Emergency Contacts
        </button>
      </div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="mt-8 bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700"
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
