import React, { useState, useEffect, useRef } from "react";
import ActionDropdown from "../Common/ActionDropdown";
import axiosInstance from "../../api/axios";
import { useNavigate } from "react-router-dom";
// 🔹 For Excel export
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const ListOfDistributor = () => {
  const navigate = useNavigate();
  const [distributors, setDistributors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [openActionId, setOpenActionId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const rowRefs = useRef({});

  useEffect(() => {
    const fetchDistributors = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem("token");
        const response = await axiosInstance.get(
          "/api/admin/superdistributors/list",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        console.log("Backend Response:", response.data);
        setDistributors(response.data.data || []); // ✅ fixed line
      } catch (error) {
        console.error("Error fetching distributors:", error);
        setDistributors([]);
      } finally {
        setLoading(false);
      }
    };

    fetchDistributors();
  }, []);

  // ✅ Dropdown close on outside click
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

  // ✅ Search functionality
  const filteredDistributors = distributors.filter(
    (distributor) =>
      distributor.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      distributor.company_name
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      distributor.mobile?.includes(searchTerm)
  );
  const indexOfLast = currentPage * entriesPerPage;
  const indexOfFirst = indexOfLast - entriesPerPage;
  const currentEntries = filteredDistributors.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredDistributors.length / entriesPerPage);

  // ✅ Download Excel file
  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(filteredDistributors);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Super Distributors");
    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const fileData = new Blob([excelBuffer], {
      type: "application/octet-stream",
    });
    saveAs(fileData, "superdistributorslist.xlsx");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-sm">Loading...</div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50">
      <div className="mx-auto bg-white rounded-lg shadow-md">
        {/* Header */}
        <div className="p-2 mb-4">
          <h1 className="text-lg font-bold text-gray-800">
            Super Distributor List
          </h1>
          <div className="flex justify-end">
            <button
              onClick={downloadExcel}
              className="bg-blue-700 text-white px-4 py-1 rounded hover:bg-blue-600 transition duration-200"
            >
              DOWNLOAD
            </button>
          </div>
        </div>

        {/* Controls */}
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-700">Show</span>
                <select
                  value={entriesPerPage}
                  onChange={(e) => setEntriesPerPage(Number(e.target.value))}
                  className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                  <option value={100}>100</option>
                </select>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-700">Search:</span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search"
                className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 text-sm rounded-md overflow-hidden">
            <thead className="bg-gray-100 text-gray-700 uppercase">
              <tr>
                {[
                  "Sr.",
                  "Name",
                  "Company",
                  "Mobile",
                  "Admin",
                  "Smart Keys",
                  "Ultra Smart Keys",
                  "DOB",
                  "Status",
                  "Action",
                ].map((head) => (
                  <th
                    key={head}
                    className="px-3 py-2 text-left font-semibold border-b border-gray-300"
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
                    {d.company_name}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-200">
                    {d.mobile}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-200">
                    {d.admin || "Admin"}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-200">
                    {d.smartKeys || 0}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-200">
                    {d.ultraSmartKeys || 0}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-200">
                    {d.dob || "N/A"}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-200 text-green-600 font-medium">
                    {d.is_active ? "Active" : "Inactive"}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-200">
                    <ActionDropdown
                      user={{ ...d, role: "superdistributor" }}
                      openActionId={openActionId}
                      setOpenActionId={setOpenActionId}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Info */}
        <div className="flex justify-between items-center px-6 py-3 border-t border-gray-200 bg-gray-50 text-xs">
          <div>
            Showing {indexOfFirst + 1} to{" "}
            {Math.min(indexOfLast, filteredDistributors.length)} of{" "}
            {filteredDistributors.length} entries
          </div>

          <div className="flex space-x-1">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 rounded ${
                  currentPage === i + 1
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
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

export default ListOfDistributor;
