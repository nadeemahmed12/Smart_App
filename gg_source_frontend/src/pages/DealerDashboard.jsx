import React, { useState, useEffect } from "react";

const DealerDashboard = () => {
  const [userName, setUserName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [statsData, setStatsData] = useState({
    todaysActivationSmartKeys: 0,
    todayActivationUltraSmartKeys: 0,
    availableSmartKeys: 0,
    availableUltraSmartKeys: 0,
    activeKeys: 0,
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
      const response = await fetch("/api/disdashboardstats");
      const data = await response.json();
      setStatsData({
        todaysActivationSmartKeys: data.todaysActivationSmartKeys || 0,
        todayActivationUltraSmartKeys: data.todayActivationUltraSmartKeys || 0,
        availableSmartKeys: data.availableSmartKeys || 0,
        availableUltraSmartKeys: data.availableUltraSmartKeys || 0,
        activeKeys: data.activeKeys || 0,
      });
      setCompanyName(data.company || "Unknown Company");
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  const fetchQrCode = async () => {
    try {
      const dealerId = localStorage.getItem("dealerId"); // ya user object se
      const response = await fetch(`/api/generateQR?dealerId=${dealerId}`);
      const data = await response.json();
      setQrCode(data.qrCode);
    } catch (error) {
      console.error("Error fetching QR code:", error);
    }
  };

  if (loading) return <div className="text-center py-10">Loading...</div>;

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
  {qrCode ? (
    <div className="mt-6 p-4 bg-white rounded-xl shadow-md hover:shadow-2xl inline-block transition-all duration-300">
      <h2 className="text-sm font-semibold mb-2">Zero Touch QR Code</h2>
      <img src={qrCode} alt="Dealer QR Code" className="w-48 h-48" />
    </div>
  ) : (
    <div className="mt-6 p-4 bg-gray-100 rounded-xl shadow inline-block text-gray-500">
      Loading QR Code...
    </div>
  )}
</div>
  )
};

export default DealerDashboard;
