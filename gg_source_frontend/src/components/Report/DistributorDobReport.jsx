import React, { useState, useEffect } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { useParams, useNavigate } from "react-router-dom";

const DistributorDobReport = () => {
  const { superDistributorId } = useParams();
  const [distributors, setDistributors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [searchName, setSearchName] = useState("");
  const navigate = useNavigate();

  // 🔹 Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `http://localhost:5000/api/dobreport/${superDistributorId}`
        );
        setDistributors(res.data);
      } catch (err) {
        console.error("Error fetching distributor DOB data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [superDistributorId]);

  // 🔹 Local Filter Logic
  const filteredData = distributors.filter((item) => {
    const matchesName = item.name
      ?.toLowerCase()
      .includes(searchName.toLowerCase());
    const matchesDate =
      (!fromDate || new Date(item.dob) >= new Date(fromDate)) &&
      (!toDate || new Date(item.dob) <= new Date(toDate));
    return matchesName && matchesDate;
  });

  // 🔹 Download Excel
  const downloadExcel = () => {
    if (!filteredData.length) {
      alert("No data available to download!");
      return;
    }
    const worksheet = XLSX.utils.json_to_sheet(filteredData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Distributor DOB Report");
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const fileData = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    saveAs(fileData, "distributor_dob_report.xlsx");
  };

  // 🔹 Reset Filters
  const resetFilters = () => {
    setFromDate("");
    setToDate("");
    setSearchName("");
  };

  return (
    <div className="p-2 rounded-md shadow-2xl">
      {/* Header */}
      <div className="w-full py-2 flex justify-between bg-gray-300 items-center">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigate(-1)}
            className="bg-blue-700 text-white px-3 py-1 rounded-sm text-sm font-semibold hover:bg-blue-800"
          >
            ← Back
          </button>
          <h2 className="font-semibold text-lg">Distributor DOB Report</h2>
        </div>

        <button
          onClick={downloadExcel}
          className="bg-blue-700 text-white px-3 mr-2 font-bold text-[12px] rounded-sm py-0.5"
        >
          Download
        </button>
      </div>

      {/* Filters */}
      <div className="flex space-x-6 mt-4">
        {/* Search by name */}
        <div className="flex flex-col">
          <label htmlFor="searchName" className="text-sm mb-1 font-medium">
            Name
          </label>
          <input
            id="searchName"
            type="text"
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            placeholder="Search Distributor"
            className="w-80 border border-gray-700 rounded-sm px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* From Date */}
        <div className="flex flex-col">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            From Date
          </label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="w-60 border border-gray-400 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* To Date */}
        <div className="flex flex-col">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            To Date
          </label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="w-60 border border-gray-400 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Apply/Reset Buttons */}
      <div className="text-center space-x-8 mt-3">
        <button
          onClick={() => {}}
          className="text-white text-sm font-semibold px-32 rounded-sm py-1 bg-blue-800 hover:bg-blue-600"
        >
          APPLY
        </button>
        <button
          onClick={resetFilters}
          className="text-white text-sm font-semibold px-32 rounded-sm py-1 bg-blue-800 hover:bg-blue-600"
        >
          RESET
        </button>
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto mt-4">
        {loading ? (
          <p className="text-center py-4 text-gray-600">Loading data...</p>
        ) : (
          <table className="min-w-full border border-gray-300 text-sm rounded-md overflow-hidden">
            <thead className="bg-gray-100 text-gray-700 uppercase">
              <tr className="border-b border-gray-300">
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">Sr.</th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">Distributor Name</th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">Company</th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">Mobile</th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">DOB</th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">Age</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-3 py-6 text-center text-gray-500 italic">
                    No data found
                  </td>
                </tr>
              ) : (
                filteredData.map((item, index) => (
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
                    <td className="px-3 py-2 border-b border-gray-200">{item.dob}</td>
                    <td className="px-3 py-2 border-b border-gray-200">{item.age}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default DistributorDobReport;
