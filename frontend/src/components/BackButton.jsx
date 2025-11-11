import React from "react";
import { useNavigate } from "react-router-dom";

const BackButton = () => {
  const navigate = useNavigate();

  return (
    <div className="text-center mt-8">
      <button
        onClick={() => navigate("/dashboard")}
        className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition"
      >
        ⬅️ Back to Dashboard
      </button>
    </div>
  );
};

export default BackButton;
