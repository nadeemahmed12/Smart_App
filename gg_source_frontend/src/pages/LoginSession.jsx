import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaTimes, FaDesktop, FaMobileAlt } from "react-icons/fa";

const LoginSessions = ({ isOpen, onClose }) => {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    if (isOpen) {
      fetchSessions();
    }
  }, [isOpen]);

  const fetchSessions = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/loginsessions", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSessions(res.data);
    } catch (err) {
      console.error("Error fetching login sessions:", err);
    }
  };

  const handleLogoutSession = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/loginsessions/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setSessions(sessions.filter((s) => s._id !== id));
    } catch (err) {
      console.error("Error logging out session:", err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black/30 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[80vh] overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-800">
            Login Sessions
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <FaTimes size={20} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[60vh] space-y-4">
          {sessions.map((session) => (
            <div
              key={session._id}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-4">
                <div className="text-blue-600">
                  {session.type === "desktop" ? (
                    <FaDesktop size={20} />
                  ) : (
                    <FaMobileAlt size={20} />
                  )}
                </div>
                <div>
                  <p className="font-medium text-gray-800">{session.device}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(session.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleLogoutSession(session._id)}
                className="text-red-600 hover:text-red-800 text-sm font-medium px-3 py-1 border border-red-600 rounded hover:bg-red-50 transition-colors"
              >
                Logout
              </button>
            </div>
          ))}
        </div>

        <div className="p-6 border-t bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginSessions;
