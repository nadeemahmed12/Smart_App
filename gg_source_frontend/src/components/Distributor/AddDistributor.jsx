import React, { useState, useEffect ,useRef} from "react";
import axiosInstance from "../../api/axios";
import { BiShow, BiHide } from "react-icons/bi";
import { Country, State, City } from "country-state-city";
import Select from "react-select";

const AddDistributor = () => {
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
    superDistributor: "",
  });

  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [superDistributors, setSuperDistributors] = useState([]);
  const [loadingSuper, setLoadingSuper] = useState(true);
  const [stateId, setStateId] = useState("");
  const [cityName, setCityName] = useState("");
  const [countryId, setCountryId] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedSuperDistName, setSelectedSuperDistName] = useState("");
  const dropdownRef = useRef(null);

  // ✅ Fetch Super Distributors
  useEffect(() => {
    const fetchSuperDistributors = async () => {
      try {
        setLoadingSuper(true);
        const token = localStorage.getItem("token");
        const response = await axiosInstance.get(
          "/api/admin/superdistributors/list",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setSuperDistributors(response.data.data || []);
      } catch (error) {
        console.error("Error fetching super distributors:", error);
        setSuperDistributors([]);
      } finally {
        setLoadingSuper(false);
      }
    };

    fetchSuperDistributors();
  }, []);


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


  // ✅ Handle email validation
  const handleChangeEmail = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (name === "email") {
      if (!emailPattern.test(value)) setError("Please enter a valid email id");
      else setError("");
    }
  };

  // ✅ General input handler
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const filteredSuperDistributors = superDistributors.filter(
    (sd) =>
      sd.name?.toLowerCase().includes(searchTerm) ||
      sd.company_name?.toLowerCase().includes(searchTerm)
  );

  // ✅ Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      console.log("Form Data before submit:", formData);

      const response = await axiosInstance.post(
        "/api/admin/distributor/add",
        {
          ...formData,
          role: "distributor",
          parent_id: Number(formData.superDistributor), // ✅ backend expects parent_id
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("✅ Distributor added successfully!");
      console.log("Response:", response.data);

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
        superDistributor: "",
      });
    } catch (error) {
      console.error("Error adding distributor:", error);
      alert(
        error.response?.data?.message ||
          "❌ Failed to add distributor. Please try again."
      );
    }
  };

  return (
    <div className="bg-gray-50 p-0">
      <div className="bg-white rounded-lg shadow-md p-4">
        {/* Header */}
        <div className="bg-gray-400 p-2 mb-4">
          <h1 className="text-sm font-bold text-gray-700">
            Add New Distributor
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Enter Name of Distributor
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter Name Of Distributor"
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Enter Email ID
            </label>
            <input
              type="email"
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
              placeholder="YYYY-MM-DD"
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* Country Select */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Country
            </label>
            <Select
              options={Country.getAllCountries().map((c) => ({
                value: c.isoCode,
                label: c.name,
              }))}
              value={
                formData.country
                  ? { label: formData.country, value: formData.country }
                  : null
              }
              onChange={(selected) => {
                setCountryId(selected.value);
                setFormData({
                  ...formData,
                  country: selected.label,
                  state: "",
                  city: "",
                });
                setStateId("");
                setCityName("");
              }}
              placeholder="Select Country"
              menuPortalTarget={document.body}
              styles={{
                menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                control: (base) => ({ ...base, borderColor: "#6b7280" }),
              }}
            />
          </div>

          {/* State Select */}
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
              value={
                formData.state
                  ? { label: formData.state, value: formData.state }
                  : null
              }
              onChange={(selected) => {
                setStateId(selected.value);
                setFormData({ ...formData, state: selected.label, city: "" });
                setCityName("");
              }}
              placeholder="Select State"
              isDisabled={!countryId}
              menuPortalTarget={document.body}
              styles={{
                menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                control: (base) => ({ ...base, borderColor: "#6b7280" }),
              }}
            />
          </div>

          {/* City Select */}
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
              value={
                formData.city
                  ? { label: formData.city, value: formData.city }
                  : null
              }
              onChange={(selected) => {
                setCityName(selected.label);
                setFormData({ ...formData, city: selected.label });
              }}
              placeholder="Select City"
              isDisabled={!stateId}
              menuPortalTarget={document.body}
              styles={{
                menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                control: (base) => ({ ...base, borderColor: "#6b7280" }),
              }}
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

          {/* Passwords */}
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

          {/* Super Distributor Dropdown */}
          {/* Super Distributor Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Super Distributor
            </label>

            {/* Search Input (acts as select box) */}
            <input
              type="text"
              placeholder="Search or select Super Distributor..."
              value={
                selectedSuperDistName || searchTerm // Show selected name or search text
              }
              onChange={(e) => {
                setSearchTerm(e.target.value.toLowerCase());
                setDropdownOpen(true); // open dropdown while typing
              }}
              onFocus={() => setDropdownOpen(true)} // open on focus
              readOnly={false}
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm text-sm focus:ring-2 focus:ring-red-400"
            />

            {/* Scrollable Dropdown */}
            {dropdownOpen && (
              <div className="absolute z-10 bg-white border border-gray-400 rounded-sm mt-1 w-full max-h-40 overflow-y-auto shadow-md scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
                {loadingSuper ? (
                  <div className="px-3 py-2 text-gray-500 text-sm">
                    Loading...
                  </div>
                ) : filteredSuperDistributors.length > 0 ? (
                  filteredSuperDistributors.map((sd) => (
                    <div
                      key={sd.id}
                      onClick={() => {
                        setFormData({ ...formData, superDistributor: sd.id });
                        setSelectedSuperDistName(sd.name);
                        setDropdownOpen(false); // ✅ close after selection
                        setSearchTerm(""); // clear filter
                      }}
                      className="px-3 py-1.5 text-sm cursor-pointer hover:bg-blue-100"
                    >
                      <span className="font-medium text-gray-700">
                        {sd.name}
                      </span>
                      {sd.company_name && (
                        <span className="text-gray-500 text-xs">
                          {" "}
                          — {sd.company_name}
                        </span>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="px-3 py-2 text-gray-500 text-sm italic">
                    No results found
                  </div>
                )}
              </div>
            )}
          </div>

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

export default AddDistributor;
