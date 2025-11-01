import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const DeviceList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [deviceStatusFilter, setDeviceStatusFilter] = useState("All");
  const [userStatusFilter, setUserStatusFilter] = useState("All");
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [loading, setLoading] = useState(false);
  const [devices, setDevices] = useState([]);
  const [openActionId, setOpenActionId] = useState(null);
  const rowRefs = useRef({});
  const navigate = useNavigate();
  // Fetch Data from API
  // useEffect(() => {
  //   const fetchDevices = async () => {
  //     setLoading(true);
  //     try {
  //       const response = await axios.get(
  //         "http://localhost:5000/api/devicelist"
  //       );
  //       setDevices(response.data || []);
  //     } catch (err) {
  //       console.error("Error fetching device list:", err);
  //       setDevices([]);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchDevices();
  // }, []);
  // 🔹 Fetch Data from localStorage instead of API
  useEffect(() => {
    setLoading(true);
    try {
      const storedDevices = JSON.parse(localStorage.getItem("devices")) || [];
      setDevices(storedDevices);
    } catch (err) {
      console.error("Error reading devices from localStorage:", err);
      setDevices([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // ✅ Filter logic (combining both filters)
  const filtered = devices.filter((d) => {
    const matchesSearch =
      searchTerm === "" ||
      d.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.mobile?.includes(searchTerm);

    const matchesDeviceStatus =
      deviceStatusFilter === "All" || d.lockStatus === deviceStatusFilter;

    const matchesUserStatus =
      userStatusFilter === "All" || d.registeredStatus === userStatusFilter;

    return matchesSearch && matchesDeviceStatus && matchesUserStatus;
  });

  // ✅ Handle Apply (for console log / future backend filters)
  const handleApply = () => {
    console.log("Applied Filters:", {
      searchTerm,
      fromDate,
      toDate,
      deviceStatusFilter,
      userStatusFilter,
    });
  };

  // ✅ Handle Reset
  const handleReset = () => {
    setSearchTerm("");
    setFromDate("");
    setToDate("");
    setDeviceStatusFilter("All");
    setUserStatusFilter("All");
  };

  return (
    <div className="bg-white p-2 space-y-4 rounded-md shadow-sm">
      {/* Header */}
      <div className="bg-gray-200 p-2">
        <h1 className="text-sm font-bold text-gray-800">Device List</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Search
          </label>
          <input
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-64 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Filters */}
        {/* From Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            From Date
          </label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* To Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            To Date
          </label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Device Status Buttons */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Devices:
          </label>
          <div className="flex gap-2">
            {["All", "Lock", "UnLock"].map((status) => (
              <button
                key={status}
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

        {/* User Status Buttons */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Users:
          </label>
          <div className="flex gap-2 flex-nowrap">
            {["All", "Active", "De-Registered"].map((status) => (
              <button
                key={status}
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

        {/* Apply & Reset */}
        <div className="flex justify-center items-end gap-2 col-span-4">
          <button
            onClick={handleApply}
            className="px-6 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            APPLY
          </button>
          <button
            onClick={handleReset}
            className="px-6 py-2 bg-gray-600 text-white text-sm font-medium rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            RESET
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        {loading ? (
          <div className="text-center py-6 text-gray-600 font-medium">
            Loading data...
          </div>
        ) : (
          <table className="min-w-full border border-gray-300 text-sm rounded-md overflow-hidden">
  <thead className="bg-gray-100 text-gray-700 uppercase">
    <tr className="border-b border-gray-300">
      {[
        "Sr.",
        "Name",
        "Mobile",
        "IMEI 1",
        "IMEI 2",
        "Loan ID",
        "Loan Provider",
        "Enroll Date",
        "Deregistered Date",
        "Lock Status",
        "Registered Status",
        "Action",
      ].map((header, idx) => (
        <th
          key={idx}
          className="px-3 py-2 text-left font-semibold border-b border-gray-300 whitespace-nowrap"
        >
          {header}
        </th>
      ))}
    </tr>
  </thead>

  <tbody>
    {filtered.length > 0 ? (
      filtered.slice(0, entriesPerPage).map((d, index) => (
        <tr
          key={d.id || index}
          className={`hover:bg-blue-100 ${
            index % 2 === 0 ? "bg-white" : "bg-gray-50"
          } transition-colors`}
        >
          <td className="px-3 py-2 border-b border-gray-200">{index + 1}</td>
          <td className="px-3 py-2 border-b border-gray-200">{d.name || "-"}</td>
          <td className="px-3 py-2 border-b border-gray-200">{d.mobile || "-"}</td>
          <td className="px-3 py-2 border-b border-gray-200">{d.imei1 || "-"}</td>
          <td className="px-3 py-2 border-b border-gray-200">{d.imei2 || "-"}</td>
          <td className="px-3 py-2 border-b border-gray-200">{d.loanId || "-"}</td>
          <td className="px-3 py-2 border-b border-gray-200">{d.loanProvider || "-"}</td>
          <td className="px-3 py-2 border-b border-gray-200">{d.enrollDate || "-"}</td>
          <td className="px-3 py-2 border-b border-gray-200">{d.deregisterDate || "-"}</td>

          {/* Lock Status */}
          <td className="px-3 py-2 border-b border-gray-200">
            <span
              className={`px-2 py-1 rounded text-xs font-medium ${
                d.lockStatus === "Lock"
                  ? "bg-red-100 text-red-800"
                  : "bg-green-100 text-green-800"
              }`}
            >
              {d.lockStatus || "-"}
            </span>
          </td>

          {/* Registered Status */}
          <td className="px-3 py-2 border-b border-gray-200">
            <span
              className={`px-2 py-1 rounded text-xs font-medium ${
                d.registeredStatus === "Active"
                  ? "bg-green-100 text-green-800"
                  : "bg-yellow-100 text-yellow-800"
              }`}
            >
              {d.registeredStatus || "-"}
            </span>
          </td>

          {/* Actions */}
          <td className="px-3 py-2 border-b border-gray-200 relative">
            <div ref={(el) => (rowRefs.current[d.id || `row-${index}`] = el)}>
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  const uniqueId = d.id || `row-${index}`;
                  setOpenActionId(openActionId === uniqueId ? null : uniqueId);
                }}
                className="text-blue-600 cursor-pointer hover:underline"
              >
                ACTION
              </span>

              {openActionId === (d.id || `row-${index}`) && (
                <div className="absolute mt-1 right-0 w-28 bg-white border rounded shadow-md z-50">
                  <div
                    onClick={() => navigate(`/editdealer/${d.id}`)}
                    className="px-3 py-1 hover:bg-gray-100 cursor-pointer"
                  >
                    Edit
                  </div>
                  <div
                    onClick={() => {
                      localStorage.setItem("currentDealer", JSON.stringify(d));
                      alert(`Logged in as ${d.name}`);
                      navigate("/dealerdashboard");
                    }}
                    className="px-3 py-1 hover:bg-gray-100 cursor-pointer"
                  >
                    Login
                  </div>
                </div>
              )}
            </div>
          </td>
        </tr>
      ))
    ) : (
      <tr>
        <td
          colSpan="12"
          className="px-3 py-12 text-center text-gray-500 text-lg font-medium"
        >
          No Data Found
        </td>
      </tr>
    )}
  </tbody>
</table>

        )}
      </div>
    </div>
  );
};

export default DeviceList;
