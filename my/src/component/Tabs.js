import React, { useState } from 'react';

const tabs = ['ALL TASKS', 'COMPLETE TASK', 'PENDING TASK'];

const Tabs = () => {
  const [activeTab, setActiveTab] = useState('ALL TASKS');
  const [formOpen, setFormOpen] = useState(false);
  const [companies, setCompanies] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  const [formData, setFormData] = useState({
    companyName: '',
    date: '',
    type: '',
    yourName: '',
    status: '',
  });

  const statusClassMap = {
    complete: 'bg-green-500',
    pending: 'bg-blue-500',
    overdue: 'bg-red-500',
  };

  const openForm = () => setFormOpen(true);

  const closeForm = () => {
    setFormOpen(false);
    setEditingIndex(null);
    setFormData({
      companyName: '',
      date: '',
      type: '',
      yourName: '',
      status: '',
    });
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingIndex !== null) {
      setCompanies((prev) => {
        const updated = [...prev];
        updated[editingIndex] = formData;
        return updated;
      });
    } else {
      setCompanies((prev) => [...prev, formData]);
    }
    closeForm();
  };

  const handleEdit = (index) => {
    setEditingIndex(index);
    setFormData(companies[index]);
    openForm();
  };

  const handleDelete = (index) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this task?');
    if (confirmDelete) {
      setCompanies((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const filteredCompanies = companies.filter((company) => {
    if (activeTab === 'ALL TASKS') return true;
    if (activeTab === 'COMPLETE TASK') return company.status === 'complete';
    if (activeTab === 'PENDING TASK') return company.status === 'pending';
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6">
      {/* Add Task Button */}
      <div className="flex justify-center mb-4 sm:mb-6">
        <button
          onClick={() => {
            setEditingIndex(null);
            setFormData({
              companyName: '',
              date: '',
              type: '',
              yourName: '',
              status: '',
            });
            openForm();
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition text-sm sm:text-base"
        >
          ADD TASKS
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded shadow mb-4 sm:mb-6 overflow-x-auto">
        <div className="flex justify-around border-b border-blue-100 text-xs sm:text-sm">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-4 py-3 font-medium whitespace-nowrap ${
                activeTab === tab ? 'text-blue-600 font-semibold' : 'text-gray-400'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute left-0 bottom-0 w-full h-1 bg-blue-600 rounded-full"></span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Table Container (Responsive Scroll) */}
      <div className="bg-white p-4 sm:p-6 rounded shadow overflow-x-auto">
        <h2 className="text-lg sm:text-xl font-semibold mb-4">Tasks</h2>
        <table className="w-full min-w-[600px] text-left border-collapse text-sm sm:text-base">
          <thead>
            <tr className="border-b border-gray-300">
              <th className="py-2 px-4">Name</th>
              <th className="py-2 px-4">Date</th>
              <th className="py-2 px-4">Type</th>
              <th className="py-2 px-4">Added By</th>
              <th className="py-2 px-4">Status</th>
              <th className="py-2 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCompanies.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-6 text-gray-500">
                  No tasks added yet.
                </td>
              </tr>
            )}
            {filteredCompanies.map(({ companyName, date, type, yourName, status }, idx) => (
              <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="py-2 px-4">{companyName}</td>
                <td className="py-2 px-4">{date}</td>
                <td className="py-2 px-4">{type}</td>
                <td className="py-2 px-4">{yourName}</td>
                <td className="py-2 px-4">
                  <span
                    className={`text-white px-3 py-1 rounded-full text-xs font-semibold ${
                      statusClassMap[status] || 'bg-gray-400'
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </span>
                </td>
                <td className="py-2 px-4 space-x-2 whitespace-nowrap">
                  <button
                    onClick={() => handleEdit(companies.indexOf(filteredCompanies[idx]))}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(companies.indexOf(filteredCompanies[idx]))}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Slide-in Form */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 flex justify-end z-50 transition-opacity duration-300 ${
          formOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeForm();
        }}
      >
        <form
          onSubmit={handleSubmit}
          className={`bg-white w-full sm:w-80 h-full p-6 sm:p-8 overflow-auto shadow-lg relative transform transition-transform duration-500 ${
            formOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <button
            type="button"
            onClick={closeForm}
            className="absolute top-4 right-4 text-red-600 text-2xl font-bold hover:text-red-800"
          >
            &times;
          </button>
          <h2 className="text-xl font-semibold mb-6">
            {editingIndex !== null ? 'Edit Task' : 'Add Task'}
          </h2>

          {['companyName', 'date', 'type', 'yourName'].map((field) => (
            <div className="mb-4" key={field}>
              <label htmlFor={field} className="block mb-1 font-medium capitalize">
                {field === 'yourName' ? 'Your Name' : field === 'type' ? 'Company Type' : field}
              </label>
              <input
                id={field}
                type={field === 'date' ? 'date' : 'text'}
                value={formData[field]}
                onChange={handleInputChange}
                required
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
          ))}

          <div className="mb-6">
            <label htmlFor="status" className="block mb-1 font-medium">
              Status
            </label>
            <select
              id="status"
              value={formData.status}
              onChange={handleInputChange}
              required
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            >
              <option value="">Select Status</option>
              <option value="complete">Complete</option>
              <option value="pending">Pending</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded font-semibold transition text-sm"
          >
            {editingIndex !== null ? 'Update' : 'Submit'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Tabs;
