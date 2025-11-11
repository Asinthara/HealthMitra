import React from "react";

function EmergencyContactsPage() {
  const contacts = [
    { name: "🚑 Ambulance", number: "108", color: "bg-red-500" },
    { name: "👮 Police", number: "100", color: "bg-blue-600" },
    { name: "🔥 Fire Service", number: "101", color: "bg-orange-500" },
    { name: "🚺 Women Helpline", number: "1091", color: "bg-pink-500" },
    { name: "👶 Child Helpline", number: "1098", color: "bg-green-500" },
    { name: "🚨 Disaster Helpline", number: "1078", color: "bg-purple-500" },
  ];

  return (
    <div className="min-h-screen bg-blue-50 p-8 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-blue-700 mb-8">🚨 Emergency Contacts</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-4xl">
        {contacts.map((c, index) => (
          <button
            key={index}
            className={`${c.color} text-white text-lg font-semibold py-6 rounded-2xl shadow-lg hover:scale-105 transition-transform`}
            onClick={() => window.open(`tel:${c.number}`)}
          >
            {c.name}
            <div className="text-xl mt-2 font-bold">{c.number}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default EmergencyContactsPage;
