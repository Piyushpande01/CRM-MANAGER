import React, { useState } from "react";
import { EyeIcon } from "@heroicons/react/24/outline";

export default function LeaveTabs() {
  const [activeTab, setActiveTab] = useState("leave");

  const [leaves, setLeaves] = useState([]);
  const [form, setForm] = useState({
    type: "",
    from: "",
    to: "",
    reason: "",
  });

  const [selectedReason, setSelectedReason] = useState(null);

  // Handle form inputs
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle apply button
  const handleApply = () => {
    if (!form.type || !form.from || !form.to) return;
    const newLeave = {
      type: form.type,
      from: form.from,
      to: form.to,
      days: 1, // placeholder, you can calculate date difference
      status: "Pending",
      reason: form.reason,
    };
    setLeaves([...leaves, newLeave]);
    setForm({ type: "", from: "", to: "", reason: "" });
    setActiveTab("leave"); // after applying, switch to Leave tab
  };

  return (
    <div className="w-full">
      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab("leave")}
          className={`flex-1 text-center py-2 text-sm font-medium ${
            activeTab === "leave"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Leave
        </button>
        <button
          onClick={() => setActiveTab("apply")}
          className={`flex-1 text-center py-2 text-sm font-medium ${
            activeTab === "apply"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Apply Leave
        </button>
      </div>

      {/* Tab Content */}
      <div className="p-4">
        {activeTab === "leave" && (
          <div className="bg-white p-6 shadow rounded-lg">
            <h2 className="text-xl font-bold mb-4">Leave Records</h2>
            {leaves.length === 0 ? (
              <p className="text-gray-600 text-sm">
                No leave records available.
              </p>
            ) : (
              <table className="w-full border-collapse border">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-2">Leave Type</th>
                    <th className="border p-2">From</th>
                    <th className="border p-2">To</th>
                    <th className="border p-2">Days</th>
                    <th className="border p-2">Status</th>
                    <th className="border p-2">Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {leaves.map((leave, index) => (
                    <tr key={index}>
                      <td className="border p-2">{leave.type}</td>
                      <td className="border p-2">{leave.from}</td>
                      <td className="border p-2">{leave.to}</td>
                      <td className="border p-2">{leave.days}</td>
                      <td
                        className={`border p-2 font-semibold ${
                          leave.status === "Approved"
                            ? "text-green-600"
                            : "text-yellow-600"
                        }`}
                      >
                        {leave.status}
                      </td>
                      <td className="border p-2 text-center">
                        <button
                          onClick={() => setSelectedReason(leave.reason)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <EyeIcon className="w-5 h-5 inline" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === "apply" && (
          <div className="space-y-8">
            {/* Apply Leave Form */}
            <div className="bg-white p-6 shadow rounded-lg">
              <h2 className="text-xl font-bold mb-4">Apply for Leave</h2>
              <div className="grid grid-cols-2 gap-4">
                <select
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  className="border p-2 rounded"
                >
                  <option value="">Select Leave Type</option>
                  <option value="Sick Leave">Sick Leave</option>
                  <option value="Casual Leave">Casual Leave</option>
                  <option value="Earned Leave">Earned Leave</option>
                </select>

                <div className="flex flex-col">
                  <label className="text-sm font-medium mb-1">From Date</label>
                  <input
                    type="date"
                    name="from"
                    value={form.from}
                    onChange={handleChange}
                    className="border p-2 rounded"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="text-sm font-medium mb-1">To Date</label>
                  <input
                    type="date"
                    name="to"
                    value={form.to}
                    onChange={handleChange}
                    className="border p-2 rounded"
                  />
                </div>

                <textarea
                  name="reason"
                  value={form.reason}
                  onChange={handleChange}
                  placeholder="Reason"
                  className="border p-2 rounded col-span-2"
                ></textarea>
              </div>

              <button
                onClick={handleApply}
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Apply
              </button>
            </div>

            {/* Leave Balance */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-green-100 p-4 rounded-lg text-center shadow">
                <h3 className="text-lg font-bold">Sick Leave</h3>
                <p>5 / 10</p>
              </div>
              <div className="bg-yellow-100 p-4 rounded-lg text-center shadow">
                <h3 className="text-lg font-bold">Casual Leave</h3>
                <p>2 / 12</p>
              </div>
              <div className="bg-blue-100 p-4 rounded-lg text-center shadow">
                <h3 className="text-lg font-bold">Earned Leave</h3>
                <p>10 / 20</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Reason Modal */}
      {selectedReason && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h3 className="text-lg font-bold mb-2">Leave Reason</h3>
            <p className="text-gray-700 mb-4">{selectedReason}</p>
            <button
              onClick={() => setSelectedReason(null)}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
