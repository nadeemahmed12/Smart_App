import React, { useState, useEffect } from "react";
import axiosInstance from "../api/axios";

const SuperDistributorDashboard = () => {
  const [userName, setUserName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [statsData, setStatsData] = useState({
    totalDistributors: 0,
    totalDealers: 0,
    availableSmartKeys: 0,
    availableUltraSmartKeys: 0,
    todaysActivationSmartKeys: 0,
    todayActivationUltraSmartKeys: 0,
    totalSmartKeysRemove: 0,
    totalUltraSmartKeysRemove: 0,
    totalRemoveKeys: 0,
  });

  const [loading, setLoading] = useState(true);

  // Fetch user name + stats
  useEffect(() => {
    const name = localStorage.getItem("userName");
    if (name) setUserName(name);
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
     const token = localStorage.getItem("token");
    
    const response = await axiosInstance.get("/api/superdistributor/dashboard", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = response.data; // Axios gives parsed JSON directly
      setStatsData({
        totalDistributors: data.totalDistributors || 0,
        totalDealers: data.totalDealers || 0,
        todaysActivationSmartKeys: data.todaysActivationSmartKeys || 0,
        todayActivationUltraSmartKeys: data.todayActivationUltraSmartKeys || 0,
        availableSmartKeys: data.availableSmartKeys || 0,
        availableUltraSmartKeys: data.availableUltraSmartKeys || 0,
        totalSmartKeysRemove: data.totalSmartKeysRemove || 0,
        totalUltraSmartKeyRemove: data.totalUltraSmartKeysRemove || 0,
        totalRemoveKeys: data.totalRemoveKeys || 0,
      });
      setCompanyName(data.company || "Unknown Company");
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-10">Loading...</div>;
  }

  return (
    <div className="py-2 px-4 max-w-7xl mx-auto">
      {/* ✅ Header Section */}
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">
          Welcome! {userName} ({companyName})
        </h1>

        {/* Refresh Button */}
        <button
          onClick={() => window.location.reload()}
          className="bg-orange-400 hover:bg-orange-300 text-white text-sm font-semibold px-4 py-2 rounded-md shadow-md hover:shadow-2xl transition-all duration-300"
        >
          Refresh
        </button>
      </div>

      {/* ✅ Stats Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(statsData).map(([key, value]) => (
          <div
            key={key}
            className="bg-white rounded-xl shadow-md hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 p-5 border border-gray-100 flex flex-col items-start"
          >
            <div className="text-4xl font-extrabold text-orange-400 drop-shadow-md">
              {value}
            </div>
            <div className="text-gray-700 mt-2 text-sm font-medium tracking-wide text-left">
              {key
                .replace(/([A-Z])/g, " $1")
                .replace(/^./, (str) => str.toUpperCase())}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SuperDistributorDashboard;
