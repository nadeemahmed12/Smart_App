import React, { useState, useEffect } from "react";
import axiosInstance from "../api/axios";
import { BiShow, BiHide } from "react-icons/bi";
import { Country, State, City } from "country-state-city";
import { useParams } from "react-router-dom";
import Select from "react-select";

const EditSuperDistributor = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    company: "",
    gst: "",
    dob: "",
    country: "India",
    state: "",
    city: "",
    address: "",
    status: "Active",
    password: "",
    confirmPassword: "",
    keysNumber: "",
    enterRemarksForKeys: "",
    loginAs: "",
    countryCode: "+91",
  });

  const { id } = useParams();
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isDeRegistered, setIsDeRegistered] = useState(false);
  const [deviceStatusFilter, setDeviceStatusFilter] = useState("smart");
  const [userStatusFilter, setUserStatusFilter] = useState();
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedState, setSelectedState] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);

  // ✅ Fetch SuperDistributor data
  useEffect(() => {
    const fetchSuperDistributor = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axiosInstance.get(
          `/api/admin/superdistributor/${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const data = res.data.data;

        setFormData({
          name: data.name || "",
          email: data.email || "",
          mobile: data.mobile || "",
          company: data.company_name || "",
          gst: data.SuperDistributorInfo?.gst_number || "",
          dob: data.dob || "",
          country: data.country || "",
          state: data.state || "",
          city: data.city || "",
          address: data.address || "",
          status: data.is_active ? "Active" : "Inactive",
          password: "",
          confirmPassword: "",
          keysNumber: data.SuperDistributorInfo?.total_keys || "",
          enterRemarksForKeys: data.SuperDistributorInfo?.remarks || "",
          loginAs: "",
          countryCode: "+91",
        });

        // ✅ Auto-select dropdown IDs
        const foundCountry = Country.getAllCountries().find(
          (c) => c.name.toLowerCase() === data.country?.toLowerCase()
        );
        if (foundCountry)
          setSelectedCountry({
            label: foundCountry.name,
            value: foundCountry.isoCode,
          });

        const foundState = foundCountry
          ? State.getStatesOfCountry(foundCountry.isoCode).find(
              (s) => s.name.toLowerCase() === data.state?.toLowerCase()
            )
          : null;
        if (foundState)
          setSelectedState({
            label: foundState.name,
            value: foundState.isoCode,
          });

        const foundCity = foundState
          ? City.getCitiesOfState(
              foundCountry.isoCode,
              foundState.isoCode
            ).find((c) => c.name.toLowerCase() === data.city?.toLowerCase())
          : null;
        if (foundCity)
          setSelectedCity({ label: foundCity.name, value: foundCity.name });
      } catch (error) {
        console.error("Error fetching super distributor:", error);
        alert("Failed to load data!");
      }
    };
    fetchSuperDistributor();
  }, [id]);

  // ✅ Email validation
  const handleChangeEmail = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === "email") {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      setError(emailPattern.test(value) ? "" : "Please enter a valid email id");
    }
  };

  // ✅ General Input Handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // ✅ Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const payload = {
        name: formData.name,
        email: formData.email,
        mobile: formData.mobile,
        company_name: formData.company,
        gst: formData.gst,
        dob: formData.dob,
        country: formData.country,
        state: formData.state,
        city: formData.city,
        address: formData.address,
        status: formData.status.toLowerCase(),
        password: formData.password,
        keysNumber: formData.keysNumber || 0,
        enterRemarksForKeys: formData.enterRemarksForKeys || "",
        userStatusFilter: userStatusFilter || "Add",
        isDeRegistered: isDeRegistered || false,
        keyType: deviceStatusFilter.toLowerCase(),
        loginAs: formData.loginAs, // ✅ LoginAs (Yes/No)
      };

      const res = await axiosInstance.put(
        `/api/admin/updatesuperdistributor/${id}`,
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Super Distributor updated successfully!");
      console.log("Response:", res.data);
    } catch (error) {
      console.error("Update failed:", error);
      alert(error.response?.data?.message || "Something went wrong!");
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
      ? City.getCitiesOfState(selectedCountry.value, selectedState.value).map(
          (c) => ({
            value: c.name,
            label: c.name,
          })
        )
      : [];

  return (
    <div className="bg-gray-50 p-0">
      <div className="bg-white rounded-lg shadow-md p-4">
        {/* Header */}
        <div className="bg-gray-400 p-2 mb-4">
          <h1 className="text-sm font-bold text-gray-700">
            Edit Super Distributor
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {/* Row 1 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Enter Name of Super
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter Name Of Super"
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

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

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Enter Mobile Number
            </label>

            <div className="flex">
              {/* Country Code Dropdown */}
              <select
                name="countryCode"
                value={formData.countryCode || "+91"}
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

              {/* Mobile Number Input */}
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

          {/* Row 2 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Enter Company Name
            </label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Enter Company Name"
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Enter GST Number
            </label>
            <input
              type="text"
              name="gst"
              value={formData.gst}
              onChange={handleChange}
              placeholder="Enter GST Number(optional)"
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Enter DOB
            </label>
            <input
              type="text"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              placeholder="DD-MMMM-YYYY"
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          {/* Country Select */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Country
            </label>
            <Select
              options={countryOptions}
              value={selectedCountry}
              onChange={(val) => {
                setSelectedCountry(val);
                setSelectedState(null);
                setSelectedCity(null);
                setFormData({
                  ...formData,
                  country: val.label,
                  state: "",
                  city: "",
                });
              }}
              placeholder="Select Country"
              menuPlacement="bottom" // 👈 always opens down
              menuPortalTarget={document.body}
              styles={{
                menuPortal: (base) => ({ ...base, zIndex: 9999 }),
              }}
            />
          </div>

          {/* ✅ State Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select State
            </label>
            <Select
              options={stateOptions}
              value={selectedState}
              onChange={(val) => {
                setSelectedState(val);
                setSelectedCity(null);
                setFormData({ ...formData, state: val.label, city: "" });
              }}
              placeholder="Select State"
              menuPlacement="bottom"
              menuPortalTarget={document.body}
              styles={{
                menuPortal: (base) => ({ ...base, zIndex: 9999 }),
              }}
              isDisabled={!selectedCountry}
            />
          </div>

          {/* ✅ City Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select City
            </label>
            <Select
              options={cityOptions}
              value={selectedCity}
              onChange={(val) => {
                setSelectedCity(val);
                setFormData({ ...formData, city: val.label });
              }}
              placeholder="Select City"
              menuPlacement="bottom"
              menuPortalTarget={document.body}
              styles={{
                menuPortal: (base) => ({ ...base, zIndex: 9999 }),
              }}
              isDisabled={!selectedState}
            />
          </div>

          {/* Row 4: Address, Password, Confirm Password */}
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
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border border-gray-500 rounded-sm px-2 py-0.5 focus:outline-none focus:ring-2 focus:ring-red-400"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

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
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confirm Password
            </label>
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
                {showConfirmPassword ? (
                  <BiHide size={20} />
                ) : (
                  <BiShow size={20} />
                )}
              </span>
            </div>
          </div>

          {/*key number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Keys Number
            </label>
            <input
              type="text"
              name="keysNumber"
              value={formData.keysNumber}
              onChange={handleChange}
              placeholder="Enter Keys Number"
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Enter Remarks for Keys
            </label>
            <input
              type="text"
              name="enterRemarksForKeys"
              value={formData.enterRemarksForKeys}
              onChange={handleChange}
              placeholder="Enter Name Of Super"
              className="w-full px-2 py-0.5 border border-gray-500 rounded-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Login As
            </label>
            <select
              name="loginAs"
              value={formData.loginAs}
              onChange={handleChange}
              className="w-full border border-gray-500 rounded-sm px-2 py-0.5 focus:outline-none focus:ring-2 focus:ring-red-400"
            >
              <option value="">Select</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>
          <div className="col-span-3 flex items-center space-x-4 mt-2">
            {/* Smart / UltraSmart */}
            <div className="flex gap-2">
              {["Smart", "UltraSmart"].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setDeviceStatusFilter(status)}
                  className={`flex-1 px-4 py-2 rounded-md text-sm font-medium capitalize transition ${
                    deviceStatusFilter === status
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex gap-2 flex-nowrap">
              {["Add", "Less"].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setUserStatusFilter(status)}
                  className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition whitespace-nowrap ${
                    userStatusFilter === status
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Row 5: Key-Deduction Toggle */}
          <div className="flex items-center justify-between mt-4">
            <label className="text-sm font-medium text-gray-700">
              Key-Deduction
            </label>

            <button
              type="button"
              onClick={() => setIsDeRegistered(!isDeRegistered)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                isDeRegistered ? "bg-blue-500" : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isDeRegistered ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {/* Submit Button */}
          <div className="md:col-span-3 flex justify-center mt-6">
            <button
              type="submit"
              className="bg-blue-800 text-white text-sm font-bold py-1 px-32 rounded-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditSuperDistributor;
