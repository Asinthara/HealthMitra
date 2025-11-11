import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold">HealthMitra</h1>
        <div className="space-x-6">
          <Link to="/dashboard" className="hover:text-gray-200">Dashboard</Link>
          <Link to="/children" className="hover:text-gray-200">Children</Link>
          <Link to="/women" className="hover:text-gray-200">Women</Link>
          <Link to="/reminders" className="hover:text-gray-200">Reminders</Link>
          <Link to="/checklist" className="hover:text-gray-200">Checklists</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
