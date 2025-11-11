import React, { useState, useEffect } from "react";
import axios from "axios";

function WomenPage() {
  const [women, setWomen] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    husbandName: "",
    age: "",
    phone: "",
    address: "",
    month: "",
  });

  useEffect(() => {
    fetchWomen();
  }, []);

  const fetchWomen = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/women");
      setWomen(res.data);
    } catch (err) {
      console.error("Error fetching women:", err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/women", formData);
      setFormData({
        name: "",
        husbandName: "",
        age: "",
        phone: "",
        address: "",
        month: "",
      });
      fetchWomen();
    } catch (err) {
      console.error("Error adding woman:", err);
    }
  };
const deleteWoman = async (id) => {
  try {
    await axios.delete(`http://localhost:5000/api/women/${id}`);
    fetchWomen();
  } catch (error) {
    console.error("Error deleting woman:", error);
  }
};

  
  return (
    <div className="p-6 bg-blue-50 min-h-screen">
      <h2 className="text-2xl font-bold text-blue-600 mb-4">Pregnant Women List</h2>

      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow-md mb-6">
        <input
          type="text"
          name="name"
          placeholder="Woman Name"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 w-full mb-2 rounded"
          required
        />
        <input
          type="text"
          name="husbandName"
          placeholder="Husband Name"
          value={formData.husbandName}
          onChange={handleChange}
          className="border p-2 w-full mb-2 rounded"
          required
        />
        <input
          type="number"
          name="age"
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
          className="border p-2 w-full mb-2 rounded"
          required
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          className="border p-2 w-full mb-2 rounded"
          required
        />
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
          className="border p-2 w-full mb-2 rounded"
          required
        />
        <input
          type="number"
          name="month"
          placeholder="Pregnancy Month"
          value={formData.month}
          onChange={handleChange}
          className="border p-2 w-full mb-2 rounded"
          required
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Add Woman
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {women.map((woman) => (
          <div key={woman._id} className="bg-white p-4 shadow rounded flex justify-between items-center">
            <div>
              <h3 className="font-bold text-lg text-blue-700">{woman.name}</h3>
              <p>Husband: {woman.husbandName}</p>
              <p>Age: {woman.age}</p>
              <p>Month: {woman.month}</p>
              <p>Phone: {woman.phone}</p>
              <p>Address: {woman.address}</p>
            </div>
            <button
              onClick={() => deleteWoman(woman._id)}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WomenPage;
