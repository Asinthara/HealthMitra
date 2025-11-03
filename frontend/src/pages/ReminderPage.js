import React, { useEffect, useState } from "react";
import axios from "axios";
import BackButton from "../components/BackButton";

const ReminderPage = () => {
  const [recipientType, setRecipientType] = useState("Children");
  const [recipients, setRecipients] = useState([]);
  const [selectedRecipient, setSelectedRecipient] = useState("");
  const [language, setLanguage] = useState("en");
  const [messageType, setMessageType] = useState("text");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  // ✅ Fetch recipient list based on selected type
  useEffect(() => {
    const fetchRecipients = async () => {
      try {
        let url = "";
        if (recipientType === "Children") {
          url = "http://localhost:5000/api/children/list/basic";
        } else if (recipientType === "Women") {
          url = "http://localhost:5000/api/women/list/basic";
        }

        const res = await axios.get(url);
        setRecipients(res.data);
      } catch (err) {
        console.error("Error fetching recipients:", err);
        setRecipients([]);
      }
    };

    fetchRecipients();
  }, [recipientType]);

  // ✅ Handle send reminder
  const handleSend = async (e) => {
    e.preventDefault();
    if (!selectedRecipient || !message) {
      setStatus("⚠️ Please select a recipient and enter a message.");
      return;
    }

    try {
      const url =
        recipientType === "Children"
          ? `http://localhost:5000/api/children/message/${selectedRecipient}`
          : `http://localhost:5000/api/women/message/${selectedRecipient}`;

      const payload = {
        message,
        type: messageType,
        language,
      };

      const res = await axios.post(url, payload);
      setStatus("✅ Message sent successfully!");
      console.log(res.data);
      setMessage("");
    } catch (err) {
      console.error("Error sending message:", err);
      setStatus("❌ Failed to send message. Please check the server logs.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-100 to-blue-200 p-6">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-blue-700 mb-6">
          Smart Reminder System 💬
        </h1>

        {/* Select Type */}
        <label className="block text-gray-700 font-medium mb-2">
          Select Type
        </label>
        <select
          value={recipientType}
          onChange={(e) => setRecipientType(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        >
          <option value="Children">Children</option>
          <option value="Women">Women</option>
        </select>

        {/* Select Recipient */}
        <label className="block text-gray-700 font-medium mb-2">
          Select Recipient
        </label>
        <select
          value={selectedRecipient}
          onChange={(e) => setSelectedRecipient(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        >
          <option value="">-- Select --</option>
          {recipients.map((r) => (
            <option key={r._id} value={r._id}>
              {r.name} ({r.phone || "No phone"})
            </option>
          ))}
        </select>

        {/* Language */}
        <label className="block text-gray-700 font-medium mb-2">Language</label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        >
          <option value="en">English</option>
          <option value="te">Telugu</option>
          <option value="hi">Hindi</option>
          <option value="ta">Tamil</option>
        </select>

        {/* Message Type */}
        <label className="block text-gray-700 font-medium mb-2">
          Message Type
        </label>
        <select
          value={messageType}
          onChange={(e) => setMessageType(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        >
          <option value="text">Text Message</option>
          <option value="voice">Voice Call</option>
        </select>

        {/* Message Box */}
        <label className="block text-gray-700 font-medium mb-2">Message</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Enter your message..."
          className="w-full border p-2 rounded mb-4"
          rows="4"
        />

        <button
          onClick={handleSend}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Send 🚀
        </button>

        {status && (
          <p className="mt-4 text-center text-sm text-gray-700">{status}</p>
        )}
      </div>
      <BackButton />
    </div>
  );
};

export default ReminderPage;
