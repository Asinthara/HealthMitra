import React from "react";
import { Navigate } from "react-router-dom";

// This component protects private routes
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  if (!token) {
    // 🚫 If no token, redirect to login
    return <Navigate to="/" replace />;
  }

  // ✅ Otherwise, allow access
  return children;
};

export default ProtectedRoute;
