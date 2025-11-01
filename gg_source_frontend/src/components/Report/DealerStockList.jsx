import React, { useState, useEffect } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { useParams, useNavigate } from "react-router-dom";

const DealerStockList = () => {
  const { distributorId } = useParams();
  const navigate = useNavigate();

  const [sortOrder, setSortOrder] = useState("");
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [stockData, setStockData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchName, setSearchName] = useState("");

  // 🔹 Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `http://localhost:5000/api/stockreport/dealers/${distributorId}`
        );
        setStockData(res.data);
      } catch (err) {
        console.error("Error fetching dealer data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [distributorId]);

  // 🔹 Filter by name
  const filteredData = stockData.filter((item) =>
    item.name.toLowerCase().includes(searchName.toLowerCase())
  );

  // 🔹 Sort logic
  const sortedData = [...filteredData].sort((a, b) => {
    if (sortOrder === "low") return a.smartKeys - b.smartKeys;
    if (sortOrder === "high") return b.smartKeys - a.smartKeys;
    return 0;
  });

  // ✅ Download Excel
  const downloadExcel = () => {
    if (!sortedData.length) {
      alert("No data available to download!");
      return;
    }

    const worksheet = XLSX.utils.json_to_sheet(sortedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Dealer Stock");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const fileData = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    saveAs(fileData, "dealer_stock_report.xlsx");
  };

  return (
    <div className="p-2 rounded-md shadow-2xl">
      {/* Header */}
      <div className="w-full py-2 flex justify-between bg-gray-300 items-center">
        <h2 className="px-2 font-semibold">Dealer Stock Report</h2>
        <div className="flex space-x-2">
          <button
            onClick={downloadExcel}
            className="bg-blue-700 text-white px-3 font-bold text-[12px] rounded-sm py-0.5"
          >
            Download
          </button>
          <button
            onClick={() => navigate(-1)} // 👈 Back button
            className="bg-gray-600 text-white px-3 font-bold text-[12px] rounded-sm py-0.5 hover:bg-gray-700"
          >
            Back
          </button>
        </div>
      </div>

      {/* 🔍 Filters Section */}
      <div className="flex space-x-6 mt-4">
        {/* Search by Name */}
        <div className="flex flex-col">
          <label htmlFor="searchName" className="text-sm mb-1 font-medium">
            Name
          </label>
          <input
            id="searchName"
            type="text"
            placeholder="Search Dealer Name"
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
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
                  Dealer Name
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
                  Smart Keys
                </th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">
                  Free Keys
                </th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">
                  Ultra Keys
                </th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">
                  Ultra Free Keys
                </th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">
                  Last Purchase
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
                  <td className="px-3 py-2 border-b border-gray-200">
                    {index + 1}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-200">
                    {item.name}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-200">
                    {item.company}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-200">
                    {item.mobile}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-200">
                    {item.address}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-200">
                    {item.smartKeys}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-200">
                    {item.smartFreeKeys}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-200">
                    {item.ultraSmartKeys}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-200">
                    {item.ultraSmartFreeKeys}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-200">
                    {item.lastPurchase}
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

export default DealerStockList;
