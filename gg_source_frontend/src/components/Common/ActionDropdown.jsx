import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axios";

const ActionDropdown = ({ user, openActionId, setOpenActionId }) => {
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  // ✅ Close dropdown when clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // agar click dropdown ke andar hua, ignore kar do
      if (dropdownRef.current && dropdownRef.current.contains(event.target)) {
        return;
      }
      // otherwise close dropdown
      setOpenActionId(null);
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [setOpenActionId]);

  // ✅ Toggle dropdown on ACTION click
  const toggleDropdown = (e) => {
    e.stopPropagation();
    const id = user.id || `row-${user.name}`;
    setOpenActionId(openActionId === id ? null : id);
  };

  // ✅ Handle Edit navigation
  const handleEdit = (e) => {
    e.stopPropagation(); // prevent outside click listener
    setOpenActionId(null); // close dropdown properly

    localStorage.setItem("currentUser", JSON.stringify(user));

    if (user.role === "superdistributor")
      navigate(`/editsuperdistributor/${user.id}`);
    else if (user.role === "distributor")
      navigate(`/editdistributor/${user.id}`);
    else navigate(`/editdealer/${user.id}`);
  };

  // ✅ Handle Login (impersonate)
const handleLogin = async (e) => {
  e.stopPropagation();
  setOpenActionId(null);

  try {
    const token = localStorage.getItem("token");

    // ✅ Dynamic route (based on role)
    const res = await axiosInstance.post(
      `/api/admin/impersonate/${user.role}/${user.id}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );

    // ✅ Backup admin token
    localStorage.setItem("adminBackupToken", token);

    // ✅ Set new impersonated token
    localStorage.setItem("role", user.role);
    localStorage.setItem("userName", res.data.user.name);
    console.log("📢 Impersonation event firing...");
    window.dispatchEvent(new Event("tokenChanged"));
    setTimeout(() => {
  console.log("📢 TokenChanged event fired again after 100ms");
  window.dispatchEvent(new Event("tokenChanged"));
}, 100);

    alert(`✅ Logged in as ${res.data.user.name}`);

    // ✅ Navigate to correct dashboard
    if (user.role === "superdistributor")
      navigate("/superdistributordashboard");
    else if (user.role === "distributor")
      navigate("/distributordashboard");
    else
      navigate("/dealerdashboard");
  } catch (error) {
    console.error("Error during impersonation:", error);
    alert(error.response?.data?.message || "Failed to impersonate selected user");
  }
};


  return (
    <div ref={dropdownRef} className="relative">
      <span
        ref={dropdownRef}
        onClick={toggleDropdown}
        className="text-blue-600 cursor-pointer hover:underline"
      >
        ACTION
      </span>

      {openActionId === (user.id || `row-${user.name}`) && (
        <div
          className="fixed z-50 bg-white border rounded shadow-md w-28"
          style={{
            top: dropdownRef.current
              ? dropdownRef.current.getBoundingClientRect().bottom + 5
              : 0,
            left: dropdownRef.current
              ? dropdownRef.current.getBoundingClientRect().right - 120
              : 0,
          }}
        >
          <div
            onClick={handleEdit}
            className="px-3 py-1 hover:bg-gray-100 cursor-pointer"
          >
            Edit
          </div>
          <div
            onClick={handleLogin}
            className="px-3 py-1 hover:bg-gray-100 cursor-pointer"
          >
            Login
          </div>
        </div>
      )}
    </div>
  );
};

export default ActionDropdown;
