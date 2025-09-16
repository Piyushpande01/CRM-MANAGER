import React, { useState } from "react";

const SmsApiTable = () => {
  const [apis, setApis] = useState([
  
  ]);

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [formData, setFormData] = useState({
    apiName: "",
    method: "",
    isDefault: "",
    totalSingleSMS: "",
    totalBulkSMS: "",
    isdCode: "",
    separator: "",
    date: "",
    status: "Pending",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddApi = () => {
    setApis((prev) => [
      ...prev,
      { id: prev.length + 1, ...formData },
    ]);
    setFormData({
      apiName: "",
      method: "",
      isDefault: "",
      totalSingleSMS: "",
      totalBulkSMS: "",
      isdCode: "",
      separator: "",
      date: "",
      status: "Pending",
    });
    setIsDrawerOpen(false);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">📋 API List Table</h1>
        <div className="space-x-2">
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700"
          >
            Add API
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700">
            List API
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full text-sm text-left border">
          <thead className="bg-gray-200 text-gray-700">
            <tr>
              <th className="px-4 py-2 border">S. No</th>
              <th className="px-4 py-2 border">API Name</th>
              <th className="px-4 py-2 border">Method</th>
              <th className="px-4 py-2 border">IsDefault</th>
              <th className="px-4 py-2 border">Total SingleSMS</th>
              <th className="px-4 py-2 border">Total BulkSMS</th>
              <th className="px-4 py-2 border">ISD Code</th>
              <th className="px-4 py-2 border">Separator</th>
              <th className="px-4 py-2 border">Date</th>
              <th className="px-4 py-2 border">Status</th>
              <th className="px-4 py-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {apis.map((api, index) => (
              <tr key={api.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border">{index + 1}</td>
                <td className="px-4 py-2 border">{api.apiName}</td>
                <td className="px-4 py-2 border">{api.method}</td>
                <td className="px-4 py-2 border">{api.isDefault}</td>
                <td className="px-4 py-2 border">{api.totalSingleSMS}</td>
                <td className="px-4 py-2 border">{api.totalBulkSMS}</td>
                <td className="px-4 py-2 border">{api.isdCode}</td>
                <td className="px-4 py-2 border">{api.separator}</td>
                <td className="px-4 py-2 border">{api.date}</td>
                <td
                  className={`px-4 py-2 border font-semibold ${
                    api.status === "Complete"
                      ? "text-green-600"
                      : "text-yellow-600"
                  }`}
                >
                  {api.status}
                </td>
                <td className="px-4 py-2 border">
                  <button className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Slide-in Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 flex justify-end bg-black bg-opacity-30">
          <div className="w-96 bg-white h-full p-6 shadow-lg overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">➕ Add API</h2>

            <div className="space-y-3">
              <input
                type="text"
                name="apiName"
                placeholder="API Name"
                value={formData.apiName}
                onChange={handleInputChange}
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                name="method"
                placeholder="Method (GET/POST)"
                value={formData.method}
                onChange={handleInputChange}
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                name="isDefault"
                placeholder="Is Default (Yes/No)"
                value={formData.isDefault}
                onChange={handleInputChange}
                className="w-full border p-2 rounded"
              />
              <input
                type="number"
                name="totalSingleSMS"
                placeholder="Total Single SMS"
                value={formData.totalSingleSMS}
                onChange={handleInputChange}
                className="w-full border p-2 rounded"
              />
              <input
                type="number"
                name="totalBulkSMS"
                placeholder="Total Bulk SMS"
                value={formData.totalBulkSMS}
                onChange={handleInputChange}
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                name="isdCode"
                placeholder="ISD Code"
                value={formData.isdCode}
                onChange={handleInputChange}
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                name="separator"
                placeholder="Separator"
                value={formData.separator}
                onChange={handleInputChange}
                className="w-full border p-2 rounded"
              />
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                className="w-full border p-2 rounded"
              />
              <select
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                className="w-full border p-2 rounded"
              >
                <option value="Pending">Pending</option>
                <option value="Complete">Complete</option>
              </select>
            </div>

            <div className="flex justify-between mt-6">
              <button
                onClick={handleAddApi}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Save
              </button>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SmsApiTable;
