import React, { useState, useEffect } from "react";
import axiosInstance from "../api/axios";
const DealerDashboard = () => {
  const [userName, setUserName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [statsData, setStatsData] = useState({
    availableSmartKeys: 0,
    availableUltraSmartKeys: 0,
    todaysActivationSmartKeys: 0,
    todayActivationUltraSmartKeys: 0,
    activeKeys: 0,
    totalSmartKeysRemove: 0,
    totalUltraSmartKeysRemove: 0,
    totalRemoveKeys: 0,

  });

  const [qrCode, setQrCode] = useState(""); // QR code state
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const name = localStorage.getItem("userName");
    if (name) setUserName(name);
    fetchDashboardData();
    fetchQrCode();
  }, []);

  const fetchDashboardData = async () => {
    try {
       const token = localStorage.getItem("token");
    
    const response = await axiosInstance.get("/api/dealer/dashboard", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = response.data; // Axios gives parsed JSON directly

      setStatsData({
         availableSmartKeys: data.availableSmartKeys || 0,
        availableUltraSmartKeys: data.availableUltraSmartKeys || 0,
        todaysActivationSmartKeys: data.todaysActivationSmartKeys || 0,
        todayActivationUltraSmartKeys: data.todayActivationUltraSmartKeys || 0,
        activeKeys: data.activeKeys || 0,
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

   // ✅ Fetch dealer QR Code
  const fetchQrCode = async () => {
    try {
      const dealerId = localStorage.getItem("dealerId");
      if (!dealerId) return console.warn("No dealerId found in localStorage");

      const token = localStorage.getItem("token");
      const response = await axiosInstance.get(`/api/dealer/generateQR?dealerId=${dealerId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setQrCode(response.data.qrCode);
    } catch (error) {
      console.error("Error fetching QR code:", error);
    }
  };

  if (loading)
    return <div className="text-center py-10 text-gray-600 text-lg">Loading Dashboard...</div>;

  return (
   <div className="py-2 px-4 max-w-7xl mx-auto">
  {/* ✅ Header Section */}
  <div className="mb-6 flex items-center justify-between">
    <h1 className="text-2xl font-bold text-gray-800">
      Welcome! {userName} ({companyName})
    </h1>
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

  {/* ✅ QR Code Section */}
 {/* QR Code Section */}
      <div className="mt-8 flex flex-col items-center">
        <h2 className="text-md font-semibold text-gray-700 mb-3">Zero Touch QR Code</h2>

        {qrCode ? (
          <div className="p-4 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
            <img src={qrCode} alt="Dealer QR Code" className="w-48 h-48 mx-auto" />
            <button
              onClick={() => {
                const link = document.createElement("a");
                link.href = qrCode;
                link.download = `${userName}-QR.png`;
                link.click();
              }}
              className="mt-3 bg-orange-500 hover:bg-orange-400 text-white px-4 py-1 rounded-md text-sm font-medium transition-all duration-200"
            >
              Download QR
            </button>
          </div>
        ) : (
          <div className="p-4 bg-gray-100 rounded-xl text-gray-500 text-center shadow">
            Loading QR Code...
          </div>
        )}
      </div>
    </div>
  );
};

export default DealerDashboard;
