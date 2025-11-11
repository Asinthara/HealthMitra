import React, { useEffect, useState } from "react";
import axios from "axios";

function ChildrenPage() {
  const [children, setChildren] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    guardianName: "",
    age: "",
    dob: "",
    phone: "",
  });
  const [loading, setLoading] = useState(false);

  // ✅ Fetch all children from backend
  const fetchChildren = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/children");
      setChildren(res.data);
    } catch (err) {
      console.error("Error fetching children:", err);
    }
  };

  useEffect(() => {
    fetchChildren();
  }, []);

  // ✅ Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Add a new child
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/children", formData);
      alert("Child added successfully!");
      setFormData({ name: "", guardianName: "", age: "", dob: "", phone: "" });
      fetchChildren();
    } catch (err) {
      console.error("Error adding child:", err);
      alert("Failed to add child");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Delete a child
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this child?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/children/${id}`);
      alert("Child deleted successfully!");
      fetchChildren();
    } catch (err) {
      console.error("Error deleting child:", err);
      alert("Failed to delete child");
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 p-6">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
        👶 Children Management
      </h1>

      {/* Add Child Form */}
      <div className="max-w-xl mx-auto bg-white p-6 rounded-2xl shadow-md mb-8">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Add New Child
        </h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            name="name"
            placeholder="Child Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            name="guardianName"
            placeholder="Guardian Name"
            value={formData.guardianName}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
          />
          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
          />
          <input
            type="date"
            name="dob"
            placeholder="Date of Birth"
            value={formData.dob}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            {loading ? "Saving..." : "Add Child"}
          </button>
        </form>
      </div>

      {/* List of Children */}
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          Saved Children
        </h2>

        {children.map((child) => (
  <div
    key={child._id}
    className="bg-white shadow rounded-xl p-4 border"
  >
    <h3 className="text-lg font-bold text-blue-700">{child.name}</h3>
    <p><strong>Guardian:</strong> {child.guardianName}</p>
    <p><strong>Age:</strong> {child.age}</p>
    <p><strong>DOB:</strong> {child.dob ? child.dob : "Not provided"}</p>
    <p><strong>Phone:</strong> {child.phone ? child.phone : "Not provided"}</p>
    <button
      onClick={() => handleDelete(child._id)}
      className="mt-3 bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 transition"
    >
      Delete
    </button>
  </div>
))}

      </div>
    </div>
  );
}

export default ChildrenPage;
