import React, { useState } from "react";
import axiosInstance from "../../api/axios";
import { BiShow, BiHide } from "react-icons/bi";
import { Country, State, City } from "country-state-city";
import Select from "react-select";

const AddSuperDistributor = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    company_name: "",
    gst: "",
    dob: "",
    country: "",
    state: "",
    city: "",
    address: "",
    password: "",
    confirmPassword: "",
    countryCode: "",
  });

  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedState, setSelectedState] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);

  // ✅ Email validation
  const handleChangeEmail = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setError(name === "email" && !emailPattern.test(value) ? "Please enter a valid email id" : "");
  };

  // ✅ General input handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // ✅ Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("❌ Passwords do not match!");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const payload = {
        ...formData,
        role: "superdistributor",
        parent_id: 1,
      };

      console.log("Payload before submit:", payload);

      const res = await axiosInstance.post("/api/admin/superdistributor/add", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert("✅ Super Distributor added successfully!");
      console.log("Response:", res.data);

      // ✅ Reset form
      setFormData({
        name: "",
        email: "",
        mobile: "",
        company_name: "",
        gst: "",
        dob: "",
        country: "",
        state: "",
        city: "",
        address: "",
        password: "",
        confirmPassword: "",
        countryCode: "+91",
      });
      setSelectedCountry(null);
      setSelectedState(null);
      setSelectedCity(null);
    } catch (error) {
      console.error("Error adding Super Distributor:", error);
      alert(error.response?.data?.message || "❌ Failed to add Super Distributor. Please try again.");
    }
  };

  // ✅ Country-State-City options
  const countryOptions = Country.getAllCountries().map((c) => ({
    value: c.isoCode,
    label: c.name,
  }));

  const stateOptions = selectedCountry
    ? State.getStatesOfCountry(selectedCountry.value).map((s) => ({
        value: s.isoCode,
        label: s.name,
      }))
    : [];

  const cityOptions =
    selectedCountry && selectedState
      ? City.getCitiesOfState(selectedCountry.value, selectedState.value).map((c) => ({
          value: c.name,
          label: c.name,
        }))
      : [];

  return (
    <div className="bg-gray-50 p-0">
      <div className="bg-white rounded-lg shadow-md p-4">
        {/* Header */}
        <div className="bg-gray-400 p-2 mb-4">
          <h1 className="text-sm font-bold text-gray-700">Add New Super Distributor</h1>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Enter Name of Super</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter Name Of Super"
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Enter Email ID</label>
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

          {/* Mobile */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Enter Mobile Number</label>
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

          {/* Company */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Enter Company Name</label>
            <input
              type="text"
              name="company_name"
              value={formData.company_name}
              onChange={handleChange}
              placeholder="Enter Company Name"
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* GST */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Enter GST Number</label>
            <input
              type="text"
              name="gst"
              value={formData.gst}
              onChange={handleChange}
              placeholder="Enter GST Number(optional)"
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* DOB */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Enter DOB</label>
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* Country Select */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Country</label>
            <Select
              options={countryOptions}
              value={selectedCountry}
              onChange={(val) => {
                setSelectedCountry(val);
                setSelectedState(null);
                setSelectedCity(null);
                setFormData({ ...formData, country: val.label, state: "", city: "" });
              }}
              placeholder="Select Country"
              menuPortalTarget={document.body}
              styles={{ menuPortal: (base) => ({ ...base, zIndex: 9999 }) }}
            />
          </div>

          {/* State Select */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select State</label>
            <Select
              options={stateOptions}
              value={selectedState}
              onChange={(val) => {
                setSelectedState(val);
                setSelectedCity(null);
                setFormData({ ...formData, state: val.label, city: "" });
              }}
              placeholder="Select State"
              isDisabled={!selectedCountry}
              menuPortalTarget={document.body}
              styles={{ menuPortal: (base) => ({ ...base, zIndex: 9999 }) }}
            />
          </div>

          {/* City Select */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select City</label>
            <Select
              options={cityOptions}
              value={selectedCity}
              onChange={(val) => {
                setSelectedCity(val);
                setFormData({ ...formData, city: val.label });
              }}
              placeholder="Select City"
              isDisabled={!selectedState}
              menuPortalTarget={document.body}
              styles={{ menuPortal: (base) => ({ ...base, zIndex: 9999 }) }}
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Enter Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter Address"
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* Passwords */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Enter Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-red-400 pr-8"
              />
              <span
                className="absolute right-2 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <BiHide size={20} /> : <BiShow size={20} />}
              </span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Enter Confirm Password</label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Enter Confirm Password"
                className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-red-400 pr-8"
              />
              <span
                className="absolute right-2 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
              >
                {showConfirmPassword ? <BiHide size={20} /> : <BiShow size={20} />}
              </span>
            </div>
          </div>

          {/* Submit */}
          <div className="md:col-span-3 flex justify-center">
            <button
              type="submit"
              className="bg-blue-800 text-white text-sm font-bold py-1 px-32 rounded-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              SUBMIT
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSuperDistributor;
