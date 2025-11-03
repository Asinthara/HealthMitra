import React, { useEffect, useState } from "react";
import axios from "axios";
import DetailsModal from "../../components/DetailsModal";
import BackButton from "../../components/BackButton";




const ChildrenPage = () => {
  const [children, setChildren] = useState([]);
  const [selectedChild, setSelectedChild] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [newChild, setNewChild] = useState({
    name: "",
    guardian: "",
    age: "",
    dob: "",
    phone: "",
  });

  // Fetch children list
  useEffect(() => {
    const fetchChildren = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/children");
        setChildren(res.data);
      } catch (err) {
        console.error("Error fetching children:", err);
      }
    };
    fetchChildren();
  }, []);

  // Add new child
  const handleAddChild = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/children/add", newChild);
      setShowForm(false);
      setNewChild({ name: "", guardian: "", age: "", dob: "", phone: "" });
      const res = await axios.get("http://localhost:5000/api/children");
      setChildren(res.data);
    } catch (err) {
      console.error("Error adding child:", err);
    }
  };

  // Delete child
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this child?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/children/${id}`);
      setChildren(children.filter((c) => c._id !== id));
    } catch (err) {
      console.error("Error deleting child:", err);
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 p-8">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
        👶 Children Records
      </h1>

      {/* List of Children */}
      <div className="grid md:grid-cols-2 gap-4">
        {children.map((child) => (
          <div
            key={child._id}
            className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition relative"
          >
            <button
              onClick={() => handleDelete(child._id)}
              className="absolute top-2 right-3 text-red-500 text-xl font-bold"
            >
              ×
            </button>

            <h2 className="font-bold text-lg">{child.name}</h2>
            <p className="text-gray-600 text-sm">
              Guardian: {child.guardian || "N/A"}
            </p>
            <p className="text-gray-600 text-sm">
              Phone: {child.phone || "N/A"}
            </p>

            <button
              onClick={() => setSelectedChild(child)}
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
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          + Add Child
        </button>
      </div>

      {/* View Details Modal */}
      {selectedChild && (
        <DetailsModal
          title="Child Details"
          details={{
            Name: selectedChild.name,
            Age: selectedChild.age,
            Guardian: selectedChild.guardian,
            DOB: selectedChild.dob,
            Phone: selectedChild.phone,
          }}
          onClose={() => setSelectedChild(null)}
        />
      )}

      {/* Add Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <form
            onSubmit={handleAddChild}
            className="bg-white p-6 rounded-xl shadow-lg w-96"
          >
            <h2 className="text-xl font-bold mb-4">Add Child</h2>
            <input
              type="text"
              placeholder="Name"
              className="w-full border p-2 mb-3 rounded"
              value={newChild.name}
              onChange={(e) =>
                setNewChild({ ...newChild, name: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Guardian Name"
              className="w-full border p-2 mb-3 rounded"
              value={newChild.guardian}
              onChange={(e) =>
                setNewChild({ ...newChild, guardian: e.target.value })
              }
            />
            <input
              type="number"
              placeholder="Age"
              className="w-full border p-2 mb-3 rounded"
              value={newChild.age}
              onChange={(e) =>
                setNewChild({ ...newChild, age: e.target.value })
              }
            />
            <input
              type="date"
              className="w-full border p-2 mb-3 rounded"
              value={newChild.dob}
              onChange={(e) =>
                setNewChild({ ...newChild, dob: e.target.value })
              }
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full border p-2 mb-3 rounded"
              value={newChild.phone}
              onChange={(e) =>
                setNewChild({ ...newChild, phone: e.target.value })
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
                className="bg-blue-600 text-white px-4 py-2 rounded"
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

export default ChildrenPage;
