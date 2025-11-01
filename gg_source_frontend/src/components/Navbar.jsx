import React, { useState, useEffect, useRef } from "react";
import { FaUserCircle, FaKey } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import LoginSessions from "../pages/LoginSession"; // Import the LoginSessions component

const Navbar = ({ sidebarExpanded }) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [userName, setUserName] = useState("");
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showLoginSessions, setShowLoginSessions] = useState(false);
  const profileRef = useRef();
  const navigate = useNavigate();

  // ✅ Check admin backup token (to show Back to Admin)
  const [isImpersonating, setIsImpersonating] = useState(false);

 useEffect(() => {
  const updateNavbarState = () => {
    const name = localStorage.getItem("userName");
    if (name) setUserName(name);

    const backupToken = localStorage.getItem("adminBackupToken");
    setIsImpersonating(!!backupToken);
  };

  // ✅ Run once on mount
  updateNavbarState();

  // ✅ Listen for impersonation, back-to-admin, logout changes
  window.addEventListener("storage", updateNavbarState);
  window.addEventListener("tokenChanged", updateNavbarState);
  window.addEventListener("popstate", updateNavbarState);

  return () => {
    window.removeEventListener("storage", updateNavbarState);
    window.removeEventListener("tokenChanged", updateNavbarState);
    window.removeEventListener("popstate", updateNavbarState);
  };
}, []);
  // ✅ Back to Admin Function
  const handleBackToAdmin = () => {
    const adminBackupToken = localStorage.getItem("adminBackupToken");
    if (adminBackupToken) {
      localStorage.setItem("token", adminBackupToken);
      localStorage.removeItem("adminBackupToken");
      localStorage.setItem("role", "admin");
      window.dispatchEvent(new Event("tokenChanged")); // force sidebar update
      navigate("/admindashboard");
    } else {
      alert("No admin session found!");
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="bg-orange-400 shadow w-full transition-all duration-300">
        <div
          className="flex items-center justify-between py-2"
          style={{ paddingLeft: sidebarExpanded ? 16 : 4, paddingRight: 16 }}
        >
          {/* Left Logo + Text */}
          <div className="flex items-center gap-2">
            <FaKey size={24} className="text-white" />
            <span className="text-xl font-bold text-white">Smart Key</span>
          </div>

          {/* ✅ Show "Back to Admin" Button if impersonating */}
          {isImpersonating && (
            <button
              onClick={handleBackToAdmin}
              className="bg-blue-700 text-white px-4 py-1 rounded hover:bg-blue-600 transition text-sm"
            >
              Back to Admin
            </button>
          )}

          {/* Right Side */}
          <div
            className="relative flex items-center gap-3 text-white"
            ref={profileRef}
          >
            <span className="font-medium">{userName || "Unknown User"}</span>
            <button
              className="focus:outline-none flex items-center"
              style={{ height: 40 }}
              onClick={() => setProfileOpen((open) => !open)}
            >
              <FaUserCircle size={32} className="text-white" />
            </button>

            {/* Dropdown Menu */}
            {profileOpen && (
              <div className="absolute right-0 top-full w-48 bg-white rounded shadow-lg z-10">
                <Link
                  to="/myaccount"
                  className="block px-3 py-1 text-gray-800 hover:bg-blue-100"
                  onClick={() => setProfileOpen(false)}
                >
                  My Account
                </Link>

                <button
                  onClick={() => {
                    setProfileOpen(false);
                    setShowLogoutModal(true);
                  }}
                  className="w-full text-left px-3 py-1 text-gray-800 hover:bg-blue-100"
                >
                  Logout
                </button>

                <button
                  onClick={() => {
                    setProfileOpen(false);
                    setShowLoginSessions(true);
                  }}
                  className="w-full text-left px-3 py-1 text-gray-800 hover:bg-blue-100"
                >
                  Login Session
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* LOGOUT MODAL */}
      {showLogoutModal && (
        <div className="fixed inset-0 flex justify-center items-center bg-black/30 z-50">
          <div className="bg-white rounded-md shadow-lg p-6 w-80 text-center">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Are you sure you want to logout?
            </h2>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => {
                  localStorage.clear();
                  window.location.href = "/";
                }}
                className="bg-blue-700 text-white px-6 py-1 rounded hover:bg-blue-500"
              >
                YES
              </button>
              <button
                onClick={() => setShowLogoutModal(false)}
                className="bg-blue-700 text-white px-6 py-1 rounded hover:bg-blue-500"
              >
                NO
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LOGIN SESSIONS MODAL */}
      <LoginSessions
        isOpen={showLoginSessions}
        onClose={() => setShowLoginSessions(false)}
      />
    </>
  );
};

export default Navbar;

