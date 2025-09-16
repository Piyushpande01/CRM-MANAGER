import { useState } from "react";

export default function Support() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "Support",
    service: "None",
    priority: "Medium",
    subject: "",
    message: "",
    attachments: [],
  });

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setFormData({ ...formData, attachments: [...formData.attachments, ...files] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(JSON.stringify(formData, null, 2));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">SUPPORT</h1>
        <p className="text-sm text-gray-500 mt-1">
       {" "}
          <span className="text-gray-700">Submit Complain</span>
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-md p-6 grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* ✅ Name */}
        <div>
          <label className="block text-gray-700 text-sm font-medium mb-2">Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="Enter your name"
            className="w-full border rounded-md px-3 py-2 focus:outline-none"
            required
          />
        </div>

        {/* ✅ Email */}
        <div>
          <label className="block text-gray-700 text-sm font-medium mb-2">Email Address</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="Enter your email"
            className="w-full border rounded-md px-3 py-2 focus:outline-none"
            required
          />
        </div>

        {/* Department */}
        <div>
          <label className="block text-gray-700 text-sm font-medium mb-2">Department</label>
          <select
            value={formData.department}
            onChange={(e) => handleChange("department", e.target.value)}
            className="w-full border rounded-md px-3 py-2 focus:outline-none"
          >
            <option>Support</option>
            <option>IT</option>
            <option>HR</option>
          </select>
        </div>

        {/* Related Service */}
        <div>
          <label className="block text-gray-700 text-sm font-medium mb-2">Related Service</label>
          <select
            value={formData.service}
            onChange={(e) => handleChange("service", e.target.value)}
            className="w-full border rounded-md px-3 py-2 focus:outline-none"
          >
            <option>None</option>
            <option>Email</option>
            <option>Network</option>
            <option>Hardware</option>
          </select>
        </div>

        {/* Priority */}
        <div>
          <label className="block text-gray-700 text-sm font-medium mb-2">Priority</label>
          <select
            value={formData.priority}
            onChange={(e) => handleChange("priority", e.target.value)}
            className="w-full border rounded-md px-3 py-2 focus:outline-none"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>

        {/* Subject */}
        <div className="md:col-span-2">
          <label className="block text-gray-700 text-sm font-medium mb-2">Subject</label>
          <input
            type="text"
            value={formData.subject}
            onChange={(e) => handleChange("subject", e.target.value)}
            placeholder="Enter subject"
            className="w-full border rounded-md px-3 py-2 focus:outline-none"
            required
          />
        </div>

        {/* Message */}
        <div className="md:col-span-2">
          <label className="block text-gray-700 text-sm font-medium mb-2">Message</label>
          <textarea
            value={formData.message}
            onChange={(e) => handleChange("message", e.target.value)}
            placeholder="Type your message..."
            rows={6}
            className="w-full border rounded-md px-3 py-2 focus:outline-none"
            required
          />
        </div>

        {/* Attachments */}
        <div className="md:col-span-2">
          <label className="block text-gray-700 text-sm font-medium mb-2">Attachments</label>
          <input
            type="file"
            multiple
            onChange={handleFileChange}
            className="w-full border rounded-md px-3 py-2 focus:outline-none"
          />
          <p className="text-xs text-gray-500 mt-1">
            Allowed file types: .jpg, .jpeg, .png, .pdf (Max size: 2MB)
          </p>
          {formData.attachments.length > 0 && (
            <ul className="mt-2 list-disc list-inside text-sm text-gray-600">
              {formData.attachments.map((file, idx) => (
                <li key={idx}>{file.name}</li>
              ))}
            </ul>
          )}
        </div>

        {/* Buttons */}
        <div className="md:col-span-2 flex gap-4 justify-end">
          <button
            type="submit"
            className="bg-purple-600 text-white py-2 px-6 rounded-md hover:bg-purple-700"
          >
            Submit
          </button>
          <button
            type="button"
            onClick={() =>
              setFormData({
                name: "",
                email: "",
                department: "Support",
                service: "None",
                priority: "Medium",
                subject: "",
                message: "",
                attachments: [],
              })
            }
            className="bg-gray-200 text-gray-700 py-2 px-6 rounded-md hover:bg-gray-300"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
