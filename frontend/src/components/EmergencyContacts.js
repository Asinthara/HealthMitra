import React from "react";

const EmergencyContacts = () => {
  const contacts = [
    { name: "Ambulance", number: "108" },
    { name: "Police", number: "100" },
    { name: "Fire Station", number: "101" },
    { name: "Women Helpline", number: "181" },
    { name: "Child Helpline", number: "1098" },
  ];

  const handleClick = (number) => {
    if (/Mobi|Android/i.test(navigator.userAgent)) {
      // On mobile: open dialer
      window.location.href = `tel:${number}`;
    } else {
      // On desktop: copy to clipboard
      navigator.clipboard.writeText(number);
      alert(`Copied ${number} to clipboard`);
    }
  };

  return (
    <div className="mt-8 bg-white rounded-2xl shadow-md p-6 max-w-xl mx-auto">
      <h2 className="text-xl font-semibold text-blue-700 mb-4 text-center">
        🚨 Emergency Contacts
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {contacts.map((c) => (
          <div
            key={c.number}
            className="flex justify-between items-center border border-blue-100 rounded-lg p-3 hover:shadow-sm transition cursor-pointer"
            onClick={() => handleClick(c.number)}
          >
            <span className="font-medium text-gray-700">{c.name}</span>
            <span className="text-blue-600 font-bold">{c.number}</span>
          </div>
        ))}
      </div>
      <p className="text-sm text-gray-500 mt-4 text-center">
        Tap to call (mobile) or click to copy (desktop)
      </p>
    </div>
  );
};

export default EmergencyContacts;
