import React, { useEffect, useState } from "react";
import axios from "axios";
import DetailsModal from "../../components/DetailsModal";
import BackButton from "../../components/BackButton";


const WomenPage = () => {
  const [women, setWomen] = useState([]);
  const [selectedWoman, setSelectedWoman] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [newWoman, setNewWoman] = useState({
    name: "",
    husbandName: "",
    phone: "",
    address: "",
    age: "",
    month: "",
  });

  // Fetch women list
  useEffect(() => {
    const fetchWomen = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/women");
        setWomen(res.data);
      } catch (err) {
        console.error("Error fetching women:", err);
      }
    };
    fetchWomen();
  }, []);

  // Add new woman
  const handleAddWoman = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/women/add", newWoman);
      setShowForm(false);
      setNewWoman({
        name: "",
        husbandName: "",
        phone: "",
        address: "",
        age: "",
        month: "",
      });
      const res = await axios.get("http://localhost:5000/api/women");
      setWomen(res.data);
    } catch (err) {
      console.error("Error adding woman:", err);
    }
  };

  // Delete woman
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/women/${id}`);
      setWomen(women.filter((w) => w._id !== id));
    } catch (err) {
      console.error("Error deleting woman:", err);
    }
  };

  return (
    <div className="min-h-screen bg-pink-50 p-8">
      <h1 className="text-3xl font-bold text-center text-pink-700 mb-6">
        👩‍🍼 Pregnant Women Records
      </h1>

      {/* List of Women */}
      <div className="grid md:grid-cols-2 gap-4">
        {women.map((woman) => (
          <div
            key={woman._id}
            className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition relative"
          >
            <button
              onClick={() => handleDelete(woman._id)}
              className="absolute top-2 right-3 text-red-500 text-xl font-bold"
            >
              ×
            </button>

            <h2 className="font-bold text-lg">{woman.name}</h2>
            <p className="text-gray-600 text-sm">
              Husband: {woman.husbandName || "N/A"}
            </p>
            <p className="text-gray-600 text-sm">
              Phone: {woman.phone || "N/A"}
            </p>

            <button
              onClick={() => setSelectedWoman(woman)}
              className="mt-3 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
            >
              View Details
            </button>
          </div>
        ))}
        
      </div>

      {/* Add Button */}
      <div className="text-center mt-6">
        <button
          onClick={() => setShowForm(true)}
          className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700"
        >
          + Add Woman
        </button>
      </div>

      {/* View Details Modal */}
      {selectedWoman && (
        <DetailsModal
          title="Woman Details"
          details={{
            Name: selectedWoman.name,
            Husband: selectedWoman.husbandName,
            Phone: selectedWoman.phone,
            Address: selectedWoman.address,
            Age: selectedWoman.age,
            "Pregnancy Month": selectedWoman.month,
          }}
          onClose={() => setSelectedWoman(null)}
        />
      )}

      {/* Add Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <form
            onSubmit={handleAddWoman}
            className="bg-white p-6 rounded-xl shadow-lg w-96"
          >
            <h2 className="text-xl font-bold mb-4 text-pink-700">
              Add Pregnant Woman
            </h2>

            <input
              type="text"
              placeholder="Name"
              className="w-full border p-2 mb-3 rounded"
              value={newWoman.name}
              onChange={(e) =>
                setNewWoman({ ...newWoman, name: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Husband Name"
              className="w-full border p-2 mb-3 rounded"
              value={newWoman.husbandName}
              onChange={(e) =>
                setNewWoman({ ...newWoman, husbandName: e.target.value })
              }
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full border p-2 mb-3 rounded"
              value={newWoman.phone}
              onChange={(e) =>
                setNewWoman({ ...newWoman, phone: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Address"
              className="w-full border p-2 mb-3 rounded"
              value={newWoman.address}
              onChange={(e) =>
                setNewWoman({ ...newWoman, address: e.target.value })
              }
            />
            <input
              type="number"
              placeholder="Age"
              className="w-full border p-2 mb-3 rounded"
              value={newWoman.age}
              onChange={(e) =>
                setNewWoman({ ...newWoman, age: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Pregnancy Month"
              className="w-full border p-2 mb-3 rounded"
              value={newWoman.month}
              onChange={(e) =>
                setNewWoman({ ...newWoman, month: e.target.value })
              }
            />

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="bg-gray-400 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-pink-600 text-white px-4 py-2 rounded"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}
      <BackButton />

    </div>
  );
};

export default WomenPage;
