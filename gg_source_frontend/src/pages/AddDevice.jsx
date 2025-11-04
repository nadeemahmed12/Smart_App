import React, { useState } from "react";
import axiosInstance from "../api/axios";

const AddDevice = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    imei: "",
    imei2: "",
    keyType: "smart",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔹 Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // 🔹 Email Validation
  const handleChangeEmail = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(value)) {
      setError("Please enter a valid email ID");
    } else {
      setError("");
    }
  };

  // 🔹 Handle Key Type
  const handleKeyType = (type) => {
    setFormData({ ...formData, keyType: type });
  };

  // 🔹 Submit Handler (Now sends data to backend)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.mobile || !formData.email || !formData.imei) {
      alert("Please fill all required fields!");
      return;
    }

    if (error) {
      alert("Fix errors before submitting");
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await axiosInstance.post(
        "/api/dealer/add/device",
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      console.log("✅ Device added:", response.data);
      alert("Device added successfully!");

      // Clear Form
      setFormData({
        name: "",
        mobile: "",
        email: "",
        imei: "",
        imei2: "",
        keyType: "smart",
      });
    } catch (err) {
      console.error("❌ Error adding device:", err);
      alert(
        err.response?.data?.message || "Something went wrong while adding device."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 p-0">
      <div className="bg-white rounded-lg shadow-md p-4">
        {/* Header */}
        <div className="bg-gray-400 p-2 mb-4">
          <h1 className="text-sm font-bold text-gray-700">Add Device</h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Enter Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter Name"
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Mobile */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Enter Mobile Number
            </label>
            <input
              type="text"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="Enter Mobile Number"
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Enter Email ID
            </label>
            <input
              type="text"
              name="email"
              value={formData.email}
              onChange={handleChangeEmail}
              placeholder="Enter Email ID"
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
          </div>

          {/* IMEI */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Enter IMEI
            </label>
            <input
              type="text"
              name="imei"
              value={formData.imei}
              onChange={handleChange}
              placeholder="Enter IMEI"
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* IMEI2 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Enter IMEI2
            </label>
            <input
              type="text"
              name="imei2"
              value={formData.imei2}
              onChange={handleChange}
              placeholder="Enter IMEI2"
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Key Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Key Type
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleKeyType("smart")}
                className={`px-4 py-1 rounded-sm border ${
                  formData.keyType === "smart"
                    ? "bg-blue-800 text-white"
                    : "bg-white text-gray-700"
                }`}
              >
                Smart
              </button>
              <button
                type="button"
                onClick={() => handleKeyType("ultra_smart")}
                className={`px-4 py-1 rounded-sm border ${
                  formData.keyType === "ultra_smart"
                    ? "bg-blue-800 text-white"
                    : "bg-white text-gray-700"
                }`}
              >
                Ultra Smart
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <div className="md:col-span-3 flex justify-center mt-4">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-800 text-white text-sm font-bold py-1 px-32 rounded-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
            >
              {loading ? "Adding..." : "Add Device"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddDevice;
