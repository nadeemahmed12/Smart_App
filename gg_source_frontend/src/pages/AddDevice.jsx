import React, { useState, useEffect } from "react";
import axios from "axios";

const AddDevice = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    countryCode: "+91",
    email: "",
    imei: "",
    imei2: "",
    keyType: "smart", // default key type
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔹 handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // 🔹 handle email validation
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

  // 🔹 handle key type button click
  const handleKeyType = (type) => {
    setFormData({ ...formData, keyType: type });
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  if (!formData.name || !formData.mobile || !formData.email || !formData.imei) {
    alert("Please fill all required fields!");
    return;
  }

  if (error) {
    alert("Fix errors before submitting");
    return;
  }
  // 🔹 Get existing devices from localStorage
  const existingDevices = JSON.parse(localStorage.getItem("devices")) || [];

  // 🔹 Add new device
  const newDevices = [...existingDevices, formData];

  // 🔹 Store back in localStorage
  localStorage.setItem("devices", JSON.stringify(newDevices));

  // 🔹 Dummy addition
  console.log("Device added (dummy):", formData);
  alert("Device added successfully!");

  // Clear form
  setFormData({
    name: "",
    mobile: "",
    countryCode: "+91",
    email: "",
    imei: "",
    imei2: "",
    keyType: "smart",
  });
};

  // 🔹 handle form submit
  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   if (!formData.name || !formData.mobile || !formData.email || !formData.imei) {
  //     alert("Please fill all required fields!");
  //     return;
  //   }

  //   if (error) {
  //     alert("Fix errors before submitting");
  //     return;
  //   }

  //   setLoading(true);
  //   try {
  //     // Replace with your API endpoint
  //     const response = await axios.post("/api/devices", formData);
  //     alert("Device added successfully!");
  //     // Clear form
  //     setFormData({
  //       name: "",
  //       mobile: "",
  //       countryCode: "+91",
  //       email: "",
  //       imei: "",
  //       imei2: "",
  //       keyType: "smart",
  //     });
  //   } catch (err) {
  //     console.error("Error adding device:", err);
  //     alert("Error adding device");
  //   }
  //   setLoading(false);
  // };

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
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* Mobile */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Enter Mobile Number
            </label>
            <div className="flex">
              <select
                name="countryCode"
                value={formData.countryCode}
                onChange={handleChange}
                className="border border-gray-500 rounded-l-sm px-2 py-0.5 focus:outline-none focus:ring-2 focus:ring-red-400 bg-white"
              >
                <option value="+91">🇮🇳 +91</option>
                <option value="+1">🇺🇸 +1</option>
                <option value="+33">🇫🇷 +33</option>
                <option value="+39">🇮🇹 +39</option>
                <option value="+81">🇯🇵 +81</option>
                <option value="+86">🇨🇳 +86</option>
                <option value="+971">🇦🇪 +971</option>
              </select>
              <input
                type="text"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                placeholder="Enter Mobile Number"
                className="w-full px-2 py-0.5 border-t border-b border-r border-gray-500 rounded-r-sm focus:outline-none focus:ring-2 focus:ring-red-400"
              />
            </div>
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
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-red-400"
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
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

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
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* KEY TYPE */}
          <div className>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Key Type
            </label>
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
