import React, { useState } from "react";
import { BiHide, BiShow } from "react-icons/bi";
import logo from "../assets/Logo.png";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axios"; // ✅ import axios instance

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axiosInstance.post("/api/auth/login", {
        mobile,
        password,
      });

      console.log("Backend Response:", response.data);

      // ✅ Extract correct data
      const { token, user } = response.data;
      const role = user.role;

      // Store role and token
      localStorage.setItem("role", role);
      localStorage.setItem("token", token); // ✅ pehle token store kar
      localStorage.setItem("user", JSON.stringify(user));
      window.dispatchEvent(new Event("tokenChanged")); // ✅ ab event fire kar
      localStorage.setItem("userName", user.name);
      localStorage.setItem("userId", user.id);
      if (user.role === "dealer") {
  localStorage.setItem("dealerId", user.id);
}

      // ✅ Navigate based on role
      if (role === "admin") navigate("/admindashboard");
      else if (role === "superdistributor")
        navigate("/superdistributordashboard");
      else if (role === "distributor") navigate("/distributordashboard");
      else if (role === "dealer") navigate("/dealerdashboard");
      else alert("Unknown role received!");
    } catch (error) {
      console.error("Login failed:", error);
      alert("Invalid Mobile or Password");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-md p-8 w-full max-w-sm">
        <div className="flex justify-center mb-6">
          <img src={logo} alt="Logo" className="h-30 w-auto" />
        </div>

        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <input
              type="text"
              placeholder="Enter Your Mobile Number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div className="mb-4 relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
              required
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-2.5 cursor-pointer text-gray-500"
            >
              {showPassword ? <BiShow size={20} /> : <BiHide size={20} />}
            </span>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-700 text-white font-semibold py-2 rounded hover:bg-blue-800 transition"
          >
            LOGIN
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
