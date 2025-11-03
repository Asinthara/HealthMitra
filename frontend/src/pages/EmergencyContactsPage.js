import React, { useState } from "react";
import BackButton from "../components/BackButton";

const EmergencyContactsPage = () => {
  const [contacts] = useState([
    { name: "Ambulance", phone: "108" },
    { name: "Fire Station", phone: "101" },
    { name: "Police", phone: "100" },
    { name: "Women Helpline", phone: "181" },
    { name: "Child Helpline", phone: "1098" },
    { name: "Health Helpline", phone: "104" },
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-100 to-red-300 flex flex-col items-center py-10">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-96">
        <h1 className="text-2xl font-bold text-center text-red-700 mb-6">
          🚨 Emergency Contacts
        </h1>

        <ul className="space-y-3">
          {contacts.map((c, i) => (
            <li
              key={i}
              className="flex justify-between items-center bg-red-50 p-3 rounded-lg shadow-sm"
            >
              <p className="font-semibold text-gray-700">{c.name}</p>
              <p className="text-gray-600">{c.phone}</p>
            </li>
          ))}
        </ul>
      </div>
      <BackButton />
    </div>
  );
};

export default EmergencyContactsPage;
