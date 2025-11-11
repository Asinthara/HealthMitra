import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ChildrenPage from "./pages/Children/ChildrenPage.jsx";
import WomenPage from "./pages/Women/WomenPage.jsx";
import RemindersPage from "./pages/ReminderPage.jsx";
import ChecklistPage from "./pages/ChecklistPage.jsx";
import EmergencyContactsPage from "./pages/EmergencyContactsPage.jsx";
import AiTipsPage from "./pages/AiTipsPage.jsx";
fetch("/api/users")
function App() {
  return (
    <Router>
      <Routes>
        {/* Default route */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Authentication */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Main functional pages */}
        <Route path="/children" element={<ChildrenPage />} />
        <Route path="/women" element={<WomenPage />} />
        <Route path="/reminders" element={<RemindersPage />} />
        <Route path="/checklists" element={<ChecklistPage />} />
        <Route path="/emergency" element={<EmergencyContactsPage />} />
        <Route path="/ai-tips" element={<AiTipsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
