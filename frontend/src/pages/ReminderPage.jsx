import React, { useEffect, useState } from "react";
import axios from "axios";

function ReminderPage() {
  const [recipientsType, setRecipientsType] = useState("children");
  const [recipients, setRecipients] = useState([]);
  const [selectedRecipient, setSelectedRecipient] = useState("");
  const [message, setMessage] = useState("");
  const [language, setLanguage] = useState("en");
  const [mode, setMode] = useState("text");
  const [loading, setLoading] = useState(false);

  // Fetch children or women depending on selection
  useEffect(() => {
    const fetchRecipients = async () => {
      try {
        const endpoint =
          recipientsType === "children"
            ? "http://localhost:5000/api/children"
            : "http://localhost:5000/api/women";
        const res = await axios.get(endpoint);
        setRecipients(res.data);
      } catch (err) {
        console.error("Error fetching recipients:", err);
      }
    };
    fetchRecipients();
  }, [recipientsType]);

  const handleSendReminder = async () => {
    if (!selectedRecipient || !message) {
      alert("Please select a recipient and enter a message.");
      return;
    }

    const recipientData = recipients.find((r) => r._id === selectedRecipient);
    if (!recipientData?.phone) {
      alert("Selected recipient has no phone number.");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/reminders/send", {
        phone: recipientData.phone,
        message,
        language,
        mode,
      });
      if (res.data.success) {
        alert(`✅ Reminder sent successfully via ${mode}!`);
      } else {
        alert("Failed to send reminder.");
      }
    } catch (err) {
      console.error("Error sending reminder:", err);
      alert("Failed to send reminder.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-blue-50">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-[450px]">
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Send Reminder
        </h1>

        {/* Recipient Type */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1 font-medium">
            Select Type:
          </label>
          <select
            className="w-full border rounded p-2"
            value={recipientsType}
            onChange={(e) => setRecipientsType(e.target.value)}
          >
            <option value="children">Children</option>
            <option value="women">Women</option>
          </select>
        </div>

        {/* Recipient Name */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1 font-medium">
            Select Recipient:
          </label>
          <select
            className="w-full border rounded p-2"
            value={selectedRecipient}
            onChange={(e) => setSelectedRecipient(e.target.value)}
          >
            <option value="">Select Name</option>
            {recipients.map((r) => (
              <option key={r._id} value={r._id}>
                {r.name} ({r.phone || "No Phone"})
              </option>
            ))}
          </select>
        </div>

        {/* Language Selection */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1 font-medium">
            Language:
          </label>
          <select
            className="w-full border rounded p-2"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="en">English</option>
            <option value="hi">Hindi</option>
            <option value="te">Telugu</option>
            <option value="ta">Tamil</option>
            <option value="ml">Malayalam</option>
          </select>
        </div>

        {/* Message Input */}
        <textarea
          className="w-full border rounded p-2 mb-4"
          rows="3"
          placeholder="Enter your reminder message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        ></textarea>

        {/* Mode Selection */}
        <div className="flex items-center justify-between mb-4">
          <label className="font-medium text-gray-700">Mode:</label>
          <div className="flex gap-4">
            <label>
              <input
                type="radio"
                name="mode"
                value="text"
                checked={mode === "text"}
                onChange={(e) => setMode(e.target.value)}
              />{" "}
              Text
            </label>
            <label>
              <input
                type="radio"
                name="mode"
                value="voice"
                checked={mode === "voice"}
                onChange={(e) => setMode(e.target.value)}
              />{" "}
              Voice
            </label>
          </div>
        </div>

        {/* Send Button */}
        <button
          onClick={handleSendReminder}
          disabled={loading}
          className={`w-full py-2 text-white rounded ${
            loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Sending..." : "Send Reminder"}
        </button>
      </div>
    </div>
  );
}

export default ReminderPage;
