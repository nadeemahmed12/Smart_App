import React, { useState, useEffect, useRef } from "react";
import axiosInstance from "../../api/axios";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import ActionDropdown from "../Common/ActionDropdown";

const DistributorList = () => {
  const [distributors, setDistributors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [openActionId, setOpenActionId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const rowRefs = useRef({});
  const role = localStorage.getItem("role"); // 🧠 get role

  // ✅ Fetch Distributors
 useEffect(() => {
  const fetchDistributors = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      

      // 🔹 Dynamic API selection
      let apiUrl = "";
      if (role === "admin") {
        apiUrl = "/api/admin/distributor/list";
      } else if (role === "superdistributor") {
        apiUrl = "/api/superdistributor/distributor/list";
      } else {
        console.warn("Unknown role:", role);
        setDistributors([]);
        return;
      }

      // 🔹 API call
      const res = await axiosInstance.get(apiUrl, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // 🔹 Handle different response keys (admin vs superdistributor)
      const data = res.data.data || res.data.distributors || [];

      setDistributors(data);
    } catch (error) {
      console.error("Error fetching distributors:", error);
      setDistributors([]);
    } finally {
      setLoading(false);
    }
  };

  fetchDistributors();
}, []);


  // ✅ Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (openActionId) {
        const ref = rowRefs.current[openActionId];
        if (ref && !ref.contains(e.target)) {
          setOpenActionId(null);
        }
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [openActionId]);

  // ✅ Filter data
  const filtered = distributors.filter(
    (d) =>
      d.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.company_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.mobile?.includes(searchTerm)
  );

  // ✅ Pagination logic
  const indexOfLast = currentPage * entriesPerPage;
  const indexOfFirst = indexOfLast - entriesPerPage;
  const currentEntries = filtered.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filtered.length / entriesPerPage);

  // ✅ Excel Export
  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(filtered);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Distributors");
    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    saveAs(
      new Blob([excelBuffer], { type: "application/octet-stream" }),
      "distributors.xlsx"
    );
  };

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        Loading...
      </div>
    );

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow-md p-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-lg font-bold text-gray-800">Distributor List</h1>
          <button
            onClick={downloadExcel}
            className="bg-blue-700 text-white px-4 py-1 rounded hover:bg-blue-600 transition duration-200"
          >
            DOWNLOAD
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row justify-between mb-4 gap-2">
          <div>
            Show{" "}
            <select
              className="border px-2 py-1 rounded"
              value={entriesPerPage}
              onChange={(e) => {
                setEntriesPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>{" "}
            entries
          </div>

          <div>
            Search:{" "}
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border px-2 py-1 rounded"
              placeholder="Search Distributor"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-visible">
          <table className="min-w-full border border-gray-300 text-sm rounded-md overflow-hidden">
            <thead className="bg-gray-100 text-gray-700 uppercase">
              <tr>
                {[
                  "Sr.",
                  "Name",
                  "Company",
                  "Mobile",
                   role === "admin" ? "Super Distributor" : null,
                  "Smart Keys",
                  "Ultra Smart Keys",
                  "DOB",
                  "Status",
                  "Action",
                ]
                .filter(Boolean)
                .map((head, i) => (
                  <th
                    key={i}
                    className="px-3 py-2 text-left border-b border-gray-300 font-semibold"
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {currentEntries.map((d, i) => (
                <tr
                  key={d.id || i}
                  className={`hover:bg-blue-100 ${
                    i % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } transition-colors`}
                >
                  <td className="px-3 py-2 border-b border-gray-200">
                    {indexOfFirst + i + 1}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-200">
                    {d.name}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-200">
                    {d.company_name || "N/A"}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-200">
                    {d.mobile}
                  </td>
                  {role === "admin" && (
  <td className="px-3 py-2 border-b border-gray-200">
    {d.super_distributor || "N/A"}
  </td>
)}
                  <td className="px-3 py-2 border-b border-gray-200">
                    {d.smartKeys || 0}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-200">
                    {d.ultraSmartKeys || 0}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-200">
                    {d.dob || "N/A"}
                  </td>
                  <td
                    className={`px-3 py-2 border-b border-gray-200 font-medium ${
                      d.is_active ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {d.is_active ? "Active" : "Inactive"}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-200">
                    <ActionDropdown
                      user={{ ...d, role: "distributor" }} // ✅ role distributor pass karo
                      openActionId={openActionId}
                      setOpenActionId={setOpenActionId}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer / Pagination */}
        <div className="flex justify-between items-center mt-3 text-sm text-gray-700">
          <div>
            Showing {indexOfFirst + 1} to{" "}
            {Math.min(indexOfLast, filtered.length)} of {filtered.length}{" "}
            entries
          </div>
          <div className="flex space-x-1">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 rounded ${
                  currentPage === i + 1
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DistributorList;
