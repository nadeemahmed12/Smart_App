import React, { useState, useEffect, useRef } from "react";
import axiosInstance from "../../api/axios";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import ActionDropdown from "../Common/ActionDropdown";

const DealerList = () => {
  const [dealers, setDealers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [openActionId, setOpenActionId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const rowRefs = useRef({});
   const user = JSON.parse(localStorage.getItem("user"));
      const role = user?.role;


  // ✅ Fetch dealer list from backend
 useEffect(() => {
  const fetchDealers = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
     
      // ✅ dynamic API route based on role
      let apiRoute = "/api/admin/dealer/list";
      if (role === "distributor") {
        apiRoute = "/api/distributor/dealer/list";
      }
      console.log("👉 Fetching dealer list from:", apiRoute);

      const res = await axiosInstance.get(apiRoute, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setDealers(res.data.dealers || []);
    } catch (error) {
      console.error("Error fetching dealers:", error);
      setDealers([]);
    } finally {
      setLoading(false);
    }
  };
  fetchDealers();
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

  // ✅ Filter dealers by name, company, mobile
  const filtered = dealers.filter(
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


  // ✅ Download Excel
  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(filtered);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Dealers");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const fileData = new Blob([excelBuffer], {
      type: "application/octet-stream",
    });

    saveAs(fileData, "dealers.xlsx");
  };

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        Loading...
      </div>
    );

  return (
    <div className="flex-1 flex flex-col p-1 min-h-screen">
      <div className="bg-white rounded shadow p-4 flex flex-col flex-1">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-lg font-bold text-gray-700">Dealer List</h1>

          <button
            onClick={downloadExcel}
            className="bg-blue-700 text-white px-4 py-1 rounded hover:bg-blue-600 transition duration-200"
          >
            DOWNLOAD
          </button>
        </div>

        {/* Controls */}
        <div className="flex justify-between mb-2 flex-col sm:flex-row gap-2">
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
              placeholder="Search"
            />
          </div>
        </div>

        {/* Table */}
        <table className="min-w-full border border-gray-300 text-sm rounded-md overflow-hidden">
          <thead className="bg-gray-100 text-gray-700 uppercase">
            <tr className="border-b border-gray-300">
              {[
                "Sr.",
                "Name",
                "Company",
                "Mobile",
                ...(role !== "distributor" ? ["Distributor"] : []),
                "Smart Keys",
                "Ultra Smart Keys",
                "DOB",
                "Status",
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
            {filtered.slice(0, entriesPerPage).map((d, i) => (
              <tr
                key={d.id || i}
                className={`hover:bg-blue-100 ${
                  i % 2 === 0 ? "bg-white" : "bg-gray-50"
                } transition-colors`}
              >
                <td className="px-3 py-2 border-b border-gray-200">{i + 1}</td>
                <td className="px-3 py-2 border-b border-gray-200">{d.name}</td>
                <td className="px-3 py-2 border-b border-gray-200">
                  {d.company_name || "N/A"}
                </td>
                <td className="px-3 py-2 border-b border-gray-200">
                  {d.mobile}
                </td>
                {role !== "distributor" && (
  <td className="px-3 py-2 border-b border-gray-200">
    {d.parent?.name || "N/A"}
  </td>
)}
                <td className="px-3 py-2 border-b border-gray-200">
                  {d.smart_keys || 0}
                </td>
                <td className="px-3 py-2 border-b border-gray-200">
                  {d.ultra_smart_keys || 0}
                </td>
                <td className="px-3 py-2 border-b border-gray-200">
                  {d.dob || "N/A"}
                </td>
                <td className="px-3 py-2 border-b border-gray-200 text-green-600 font-medium">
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

        {/* Footer */}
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

export default DealerList;
