import React, { useState, useEffect, useRef } from "react";
import axiosInstance from "../../api/axios";
import { BiShow, BiHide } from "react-icons/bi";
import { Country, State, City } from "country-state-city";
import Select from "react-select";

const AddDealer = () => {
  const role = localStorage.getItem("role"); // 👈 fetch role
  const loggedInId = localStorage.getItem("userId"); // 👈 fetch distributor id if logged in as distributor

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
    distributorId: role === "distributor" ? loggedInId : "", // 👈 auto set for distributor
  });

  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [distributors, setDistributors] = useState([]);
  const [stateId, setStateId] = useState("");
  const [countryId, setCountryId] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedDistributorName, setSelectedDistributorName] = useState("");
  const [loadingDist, setLoadingDist] = useState(true);

  const dropdownRef = useRef(null); // ✅ Ref for outside click detection

  // ✅ Close dropdown when clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // ✅ Fetch Distributors List
  useEffect(() => {
    const fetchDistributors = async () => {
      if (role === "distributor") return; // 👈 skip for distributor login
      try {
        setLoadingDist(true);
        const token = localStorage.getItem("token");
        const res = await axiosInstance.get("/api/admin/distributor/list", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setDistributors(res.data.data || []);
      } catch (err) {
        console.error("Error fetching distributors:", err);
      } finally {
        setLoadingDist(false);
      }
    };
    fetchDistributors();
  }, [role]);

  // ✅ Email validation handler
  const handleChangeEmail = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (name === "email") {
      if (!emailPattern.test(value)) setError("Please enter a valid email id");
      else setError("");
    }
  };

  // ✅ General change handler
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ Filter Distributors
  const filteredDistributors = distributors.filter(
    (dist) =>
      dist.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dist.company_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("role:", role);
console.log("distributorId:", formData.distributorId);
   if (
    !formData.name ||
    !formData.email ||
    !formData.mobile ||
    !formData.password ||
    (role !== "distributor" && !formData.distributorId)
  ) {
    alert("Please fill all required fields!");
    return;
  }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const payload = {
        name: formData.name,
        mobile: formData.mobile,
        email: formData.email,
        password: formData.password,
        parent_id: Number(formData.distributorId), // 👈 distributor auto set
        company_name: formData.company_name,
        gst: formData.gst,
        dob: formData.dob,
        country: formData.country,
        state: formData.state,
        city: formData.city,
        address: formData.address,
      };
      const endpoint =
        role === "distributor"
          ? "/api/distributor/dealer/add"
          : "/api/admin/dealer/add";

      const res = await axiosInstance.post(endpoint, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 201) {
        alert("✅ Dealer added successfully!");
      }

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
        distributorId: role === "distributor" ? loggedInId : "",
      });
      setSelectedDistributorName("");
    } catch (error) {
      console.error("❌ Error adding dealer:", error);
      alert(error.response?.data?.message || "Failed to add dealer");
    }
  };

  return (
    <div className="bg-gray-50 p-0">
      <div className="bg-white rounded-lg shadow-md p-4">
        {/* Header */}
        <div className="bg-gray-400 p-2 mb-4">
          <h1 className="text-sm font-bold text-gray-700">Add Dealer</h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Enter Name of Dealer
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter Dealer Name"
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:ring-2 focus:ring-red-400"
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
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:ring-2 focus:ring-red-400"
            />
            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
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
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* Company */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Enter Company Name
            </label>
            <input
              type="text"
              name="company_name"
              value={formData.company_name}
              onChange={handleChange}
              placeholder="Enter Company Name"
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* GST */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Enter GST Number
            </label>
            <input
              type="text"
              name="gst"
              value={formData.gst}
              onChange={handleChange}
              placeholder="Enter GST Number (optional)"
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* DOB */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Enter DOB
            </label>
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* Country */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Country
            </label>
            <Select
              options={Country.getAllCountries().map((c) => ({
                value: c.isoCode,
                label: c.name,
              }))}
              onChange={(selected) => {
                setCountryId(selected.value);
                setFormData({
                  ...formData,
                  country: selected.label,
                  state: "",
                  city: "",
                });
                setStateId("");
              }}
              placeholder="Select Country"
            />
          </div>

          {/* State */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select State
            </label>
            <Select
              options={
                countryId
                  ? State.getStatesOfCountry(countryId).map((s) => ({
                      value: s.isoCode,
                      label: s.name,
                    }))
                  : []
              }
              onChange={(selected) => {
                setStateId(selected.value);
                setFormData({
                  ...formData,
                  state: selected.label,
                  city: "",
                });
              }}
              placeholder="Select State"
              isDisabled={!countryId}
            />
          </div>

          {/* City */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select City
            </label>
            <Select
              options={
                countryId && stateId
                  ? City.getCitiesOfState(countryId, stateId).map((c) => ({
                      value: c.name,
                      label: c.name,
                    }))
                  : []
              }
              onChange={(selected) =>
                setFormData({ ...formData, city: selected.label })
              }
              placeholder="Select City"
              isDisabled={!stateId}
            />
          </div>
          {/* Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Enter Address
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter Address"
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Enter Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="w-full px-2 py-0.5 border border-gray-500 rounded-sm pr-8 focus:ring-2 focus:ring-red-400"
              />
              <span
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500"
              >
                {showPassword ? <BiHide /> : <BiShow />}
              </span>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Enter Confirm Password
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Enter Confirm Password"
                className="w-full px-2 py-0.5 border border-gray-500 rounded-sm pr-8 focus:ring-2 focus:ring-red-400"
              />
              <span
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500"
              >
                {showConfirmPassword ? <BiHide /> : <BiShow />}
              </span>
            </div>
          </div>

          {/* Distributor Dropdown */}
          {/* ✅ Show distributor dropdown only for Admin */}
          {role !== "distributor" && (
            <div className="relative" ref={dropdownRef}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Distributor
              </label>

              <input
                type="text"
                placeholder="Search or select Distributor..."
                value={selectedDistributorName || searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value.toLowerCase());
                  setDropdownOpen(true);
                }}
                onFocus={() => setDropdownOpen(true)}
                className="w-full px-2 py-0.5 border border-gray-500 rounded-sm text-sm focus:ring-2 focus:ring-red-400"
              />

              {dropdownOpen && (
                <div className="absolute z-10 bg-white border border-gray-400 rounded-sm mt-1 w-full max-h-40 overflow-y-auto shadow-md">
                  {loadingDist ? (
                    <div className="px-3 py-2 text-gray-500 text-sm">
                      Loading...
                    </div>
                  ) : (
                    distributors.map((dist) => (
                      <div
                        key={dist.id}
                        onClick={() => {
                          setFormData({ ...formData, distributorId: dist.id });
                          setSelectedDistributorName(dist.name);
                          setDropdownOpen(false);
                          setSearchTerm("");
                        }}
                        className="px-3 py-1.5 text-sm cursor-pointer hover:bg-blue-100"
                      >
                        {dist.name} — {dist.company_name}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          )}

          {/* Submit */}
          <div className="md:col-span-3 flex justify-center">
            <button
              type="submit"
              className="bg-blue-800 text-white text-sm font-bold py-1 px-32 rounded-sm hover:bg-blue-700"
            >
              SUBMIT
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddDealer;
