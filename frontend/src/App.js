// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import ReminderPage from "./pages/ReminderPage";
import ChildrenPage from "./pages/Children/ChildrenPage";
import WomenPage from "./pages/Women/WomenPage";
import AiTipsPage from "./pages/AiTipsPage";
import RegisterPage from "./pages/RegisterPage";
import EmergencyContactsPage from "./pages/EmergencyContactsPage";






function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/reminders" element={<ReminderPage />} />
        <Route path="/children" element={<ChildrenPage />} />
        <Route path="/women" element={<WomenPage />} />
        <Route path="/ai-tips" element={<AiTipsPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/emergency-contacts" element={<EmergencyContactsPage />} />

      </Routes>
    </Router>
  );
}

export default App;
