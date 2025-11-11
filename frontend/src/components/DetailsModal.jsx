// 📁 src/components/DetailsModal.js
import React from "react";

const DetailsModal = ({ title, details, onClose }) => {
  if (!details) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-xl w-96 animate-fadeIn">
        <h2 className="text-2xl font-bold mb-3 text-blue-700 text-center">{title}</h2>

        <div className="text-gray-700 space-y-2">
          {Object.entries(details).map(([key, value]) => (
            <p key={key}>
              <b className="capitalize">{key.replace(/([A-Z])/g, " $1")}:</b> {value || "—"}
            </p>
          ))}
        </div>

        <div className="text-center mt-5">
          <button
            onClick={onClose}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetailsModal;
