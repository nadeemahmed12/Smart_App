import React, { useState, useEffect } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { useParams, useNavigate } from "react-router-dom";

const DistributorLowActivatedReport = () => {
  const { superDistributorId } = useParams();
  const [sortOrder, setSortOrder] = useState("");
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [distributorData, setDistributorData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // 🔹 Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `http://localhost:5000/api/lowactivationreport/${superDistributorId}`
        );
        setDistributorData(res.data);
      } catch (err) {
        console.error("Error fetching distributor low activation data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [superDistributorId]);

  // 🔹 Sort logic
  const sortedData = [...distributorData].sort((a, b) => {
    if (sortOrder === "low") return a.activatedKeys - b.activatedKeys;
    if (sortOrder === "high") return b.activatedKeys - a.activatedKeys;
    return 0;
  });

  // ✅ Excel Download
  const downloadExcel = () => {
    if (!sortedData.length) {
      alert("No data available to download!");
      return;
    }

    const worksheet = XLSX.utils.json_to_sheet(sortedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Distributor Low Activation");

    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const fileData = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    saveAs(fileData, "distributor_low_activation_report.xlsx");
  };

  // ✅ Handle View → navigate to dealer list
  const handleView = (distributorId) => {
    navigate(`/dealer-low-activation/${distributorId}`);
  };

  return (
    <div className="p-2 rounded-md shadow-2xl">
      {/* Header Section */}
      <div className="w-full py-2 flex justify-between bg-gray-300 items-center">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigate(-1)}
            className="bg-blue-700 text-white px-3 py-1 rounded-sm text-sm font-semibold hover:bg-blue-800"
          >
            ← Back
          </button>
          <h2 className="font-semibold text-lg">Distributor Low Activation Report</h2>
        </div>
        <button
          onClick={downloadExcel}
          className="bg-blue-700 text-white px-3 mr-2 font-bold text-[12px] rounded-sm py-0.5"
        >
          Download
        </button>
      </div>

      {/* Filters Section */}
      <div className="flex space-x-6 mt-4">
        <div className="flex flex-col">
          <label htmlFor="searchName" className="text-sm mb-1 font-medium">
            Name
          </label>
          <input
            id="searchName"
            type="text"
            placeholder="Search Name"
            className="w-80 border border-gray-700 rounded-sm px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Sort By */}
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Sort By:</label>
          <div className="flex items-center bg-gray-100 rounded-md overflow-hidden">
            <button
              onClick={() => setSortOrder("low")}
              className={`px-4 py-1 text-sm font-semibold transition-all duration-200 ${
                sortOrder === "low"
                  ? "bg-blue-400 text-white"
                  : "text-gray-700 hover:bg-gray-200"
              }`}
            >
              Low
            </button>
            <button
              onClick={() => setSortOrder("high")}
              className={`px-4 py-1 text-sm font-semibold transition-all duration-200 ${
                sortOrder === "high"
                  ? "bg-blue-400 text-white"
                  : "text-gray-700 hover:bg-gray-200"
              }`}
            >
              High
            </button>
            <button className="ml-6 px-28 py-1 bg-blue-800 text-white text-[12px] font-semibold rounded-sm">
              APPLY
            </button>
          </div>
        </div>
      </div>

      {/* Entries per page */}
      <div className="flex flex-col mt-4">
        <span>Show</span>
        <select
          value={entriesPerPage}
          onChange={(e) => setEntriesPerPage(Number(e.target.value))}
          className="border w-14 border-gray-300 rounded-sm py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
        </select>
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto mt-4">
        {loading ? (
          <p className="text-center py-4 text-gray-600">Loading data...</p>
        ) : (
          <table className="min-w-full border border-gray-300 text-sm rounded-md overflow-hidden">
            <thead className="bg-gray-100 text-gray-700 uppercase">
              <tr className="border-b border-gray-300">
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">
                  Sr.
                </th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">
                  Name
                </th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">
                  Company
                </th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">
                  Mobile
                </th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">
                  Address
                </th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">
                  Activated Keys
                </th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {sortedData.slice(0, entriesPerPage).map((item, index) => (
                <tr
                  key={item.id || index}
                  className={`hover:bg-blue-100 ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } transition-colors`}
                >
                  <td className="px-3 py-2 border-b border-gray-200">{index + 1}</td>
                  <td className="px-3 py-2 border-b border-gray-200">{item.name}</td>
                  <td className="px-3 py-2 border-b border-gray-200">{item.company}</td>
                  <td className="px-3 py-2 border-b border-gray-200">{item.mobile}</td>
                  <td className="px-3 py-2 border-b border-gray-200">{item.address}</td>
                  <td className="px-3 py-2 border-b border-gray-200">{item.activatedKeys}</td>
                  <td className="px-3 py-2 border-b border-gray-200">
                    <button
                      onClick={() => handleView(item.distributor_id)}
                      className="text-white px-2 py-1 rounded-md bg-blue-700 hover:bg-blue-800"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default DistributorLowActivatedReport;
