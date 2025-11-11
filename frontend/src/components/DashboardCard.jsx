import React from "react";

function DashboardCard({ title, count, color }) {
  return (
    <div className={`rounded-2xl shadow-md p-6 text-center ${color}`}>
      <h2 className="text-lg font-semibold mb-2 text-white">{title}</h2>
      <p className="text-3xl font-bold text-white">{count}</p>
    </div>
  );
}

export default DashboardCard;
