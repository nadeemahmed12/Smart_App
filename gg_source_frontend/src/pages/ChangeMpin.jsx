import AppLayout from "../layouts/AppLayout";
import React, { useState } from "react";
import { BiShow, BiHide } from "react-icons/bi";

const ChangeMpin = () => {
  const [showNewMpin, setShowNewMpin] = useState(false);
  const [showConfirmMpin, setShowConfirmMpin] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);


   const [role, setRole] = useState(""); // selected role
    const [name, setName] = useState(""); // selected name
  

   // Dummy data for names based on role
  const namesByRole = {
    superdistributor: ["Super Dist 1", "Super Dist 2"],
    distributor: ["Distributor 1", "Distributor 2"],
    dealer: ["Dealer 1", "Dealer 2"],
  };
  const handleRoleChange = (e) => {
    setRole(e.target.value);
    setName(""); // reset name when role changes
  };


  return (
      <div className="max-w-md mx-auto mt-8 p-6 bg-white rounded shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">
          Change MPIN
        </h2>
        {/* Form Start */}
        <form className="space-y-4">
          {/* Select Role Type */}
          <div>
          <label className="block text-gray-700 font-medium mb-1">
            Select Role Type
          </label>
          <select
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
            value={role}
            onChange={handleRoleChange}
          >
            <option value="">Select User</option>
            <option value="superdistributor">Super Distributor</option>
            <option value="distributor">Distributor</option>
            <option value="dealer">Dealer</option>
          </select>
        </div>

          {/* Select User */}
           {/* Select Name */}
       <div className="relative">
  <label className="block text-gray-700 font-medium mb-1">
    Select Name
  </label>
  <input
    type="text"
    placeholder="Name"
    value={name}
    readOnly
    onClick={() => role && setOpenDropdown(!openDropdown)}
    className={`w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200 cursor-pointer ${
      !role ? "bg-gray-100" : "bg-white"
    }`}
    disabled={!role}
  />
  {role && openDropdown && (
    <div className="absolute z-50 w-full bg-white border mt-1 rounded shadow max-h-40 overflow-y-auto">
      {namesByRole[role].map((n, idx) => (
        <div
          key={idx}
          className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
          onClick={() => {
            setName(n);
            setOpenDropdown(false);
          }}
        >
          {n}
        </div>
      ))}
    </div>
  )}
</div>

          {/* Enter New MPIN */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Enter New MPIN
            </label>
            <div className="relative">
              <input
                type={showNewMpin ? "text" : "password"}
                placeholder="Enter New MPIN"
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200 pr-10"
              />
              <span
                className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
                onClick={() => setShowNewMpin((v) => !v)}
              >
                {showNewMpin ? <BiShow size={20} /> : <BiHide size={20} />}
              </span>
            </div>
          </div>

          {/* Confirm MPIN */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Enter Confirm MPIN
            </label>
            <div className="relative">
              <input
                type={showConfirmMpin ? "text" : "password"}
                placeholder="Confirm New MPIN"
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200 pr-10"
              />
              <span
                className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
                onClick={() => setShowConfirmMpin((v) => !v)}
              >
                {showConfirmMpin ? <BiShow size={20} /> : <BiHide size={20} />}
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
            >
              Submit
            </button>
          </div>
        </form>
        {/* Form End */}
      </div>
  );
};

export default ChangeMpin;
