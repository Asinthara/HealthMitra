import React, { useEffect, useState } from "react";
import axios from "axios";

function ChecklistPage() {
  const [memberType, setMemberType] = useState("child");
  const [members, setMembers] = useState([]);
  const [selectedMember, setSelectedMember] = useState("");
  const [checklists, setChecklists] = useState([]);
  const [vaccinationName, setVaccinationName] = useState("");

  useEffect(() => {
    fetchMembers();
  }, [memberType]);

  useEffect(() => {
    if (selectedMember) fetchChecklists();
  }, [selectedMember]);

  const fetchMembers = async () => {
    try {
      const res = await axios.get(
  `http://localhost:5000/api/${memberType === "child" ? "children" : "women"}`
);

      setMembers(res.data);
      setSelectedMember("");
      setChecklists([]);
    } catch (err) {
      console.error("Error fetching members:", err);
    }
  };

  const fetchChecklists = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/checklists?memberType=${memberType}&memberId=${selectedMember}`
      );
      setChecklists(res.data);
    } catch (err) {
      console.error("Error fetching checklists:", err);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!vaccinationName.trim() || !selectedMember) return;
    try {
      await axios.post("http://localhost:5000/api/checklists", {
        memberType,
        memberId: selectedMember,
        vaccinationName,
      });
      setVaccinationName("");
      fetchChecklists();
    } catch (err) {
      console.error("Error adding checklist item:", err);
    }
  };

  const toggleStatus = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/checklists/${id}/status`);
      fetchChecklists();
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

 const updateStatus = async (id, newStatus) => {
  try {
    await axios.put(`http://localhost:5000/api/checklists/${id}/status`, {
      status: newStatus,
    });
    fetchChecklists();
  } catch (err) {
    console.error("Error updating status:", err);
  }
};


  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/checklists/${id}`);
      fetchChecklists();
    } catch (err) {
      console.error("Error deleting checklist item:", err);
    }
  };

  return (
    <div className="p-8 bg-blue-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-6 text-blue-700">
        Member Checklist
      </h1>

      {/* Select Member Type */}
      <div className="flex justify-center mb-4">
        <select
          value={memberType}
          onChange={(e) => setMemberType(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="child">Child</option>
          <option value="woman">Woman</option>
        </select>
      </div>

      {/* Select Specific Member */}
      <div className="flex justify-center mb-4">
        <select
          value={selectedMember}
          onChange={(e) => setSelectedMember(e.target.value)}
          className="border p-2 rounded w-1/2"
        >
          <option value="">Select Member</option>
          {members.map((m) => (
  <option key={m._id} value={m._id}>
    {memberType === "child"
      ? `${m.name} (Guardian: ${m.guardianName || m.guardian || "N/A"})`
      : `${m.name} (Husband: ${m.husbandName || "N/A"})`}
  </option>
))}

        </select>
      </div>

      {/* Add Vaccination */}
      {selectedMember && (
        <form
          onSubmit={handleAdd}
          className="flex justify-center mb-6 space-x-2"
        >
          <input
            type="text"
            placeholder="Enter vaccination/checkup name..."
            value={vaccinationName}
            onChange={(e) => setVaccinationName(e.target.value)}
            className="w-1/2 p-2 border rounded"
          />
          <button className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700">
            Add
          </button>
        </form>
      )}

      {/* Checklist Display */}
      {selectedMember && (
        <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow-md">
          {checklists.length === 0 ? (
            <p className="text-center text-gray-500">
              No checklist items for this member.
            </p>
          ) : (
            <ul>
              {checklists.map((item) => (
                <li
                  key={item._id}
                  className="flex justify-between items-center border-b py-2"
                >
                  <span
  className={`cursor-pointer ${
    item.status === "completed"
      ? "line-through text-gray-500"
      : ""
  }`}
>
  {item.vaccinationName}
</span>

<div className="flex space-x-2">
  <button
    onClick={() => updateStatus(item._id, "pending")}
    className={`px-3 py-1 rounded text-sm ${
      item.status === "pending"
        ? "bg-yellow-500 text-white"
        : "bg-yellow-200 text-gray-600"
    }`}
  >
    Pending
  </button>
  <button
    onClick={() => updateStatus(item._id, "completed")}
    className={`px-3 py-1 rounded text-sm ${
      item.status === "completed"
        ? "bg-green-500 text-white"
        : "bg-green-200 text-gray-600"
    }`}
  >
    Completed
  </button>
</div>


                  <div>
                    <span
                      className={`mr-4 px-2 py-1 rounded text-sm ${
                        item.status === "completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {item.status}
                    </span>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default ChecklistPage;
