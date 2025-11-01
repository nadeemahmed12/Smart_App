import React, { useState, useEffect } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { useNavigate } from "react-router-dom";

const SuperDistributorSalesList = () => {
  const [salesData, setSalesData] = useState([]);
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // 🔹 Fetch Data
  const fetchSuperDistributorSales = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/admin/sales/superdistributors");
      setSalesData(res.data || []);
    } catch (err) {
      console.error("Error fetching sales data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuperDistributorSales();
  }, []);

  // 🔹 Download Excel
  const downloadExcel = () => {
    if (!salesData.length) {
      alert("No data available to download!");
      return;
    }

    const worksheet = XLSX.utils.json_to_sheet(salesData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Super Distributor Sales");

    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const fileData = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    saveAs(fileData, "super_distributor_sales.xlsx");
  };

  // 🔹 Handle View click (to open Distributor list)
  const handleView = (superDistributorId) => {
    navigate(`/salesreport/distributors/${superDistributorId}`);
  };

  // 🔹 Handle Go Back click (to return to Admin Sales page)
  const handleGoBack = () => {
    navigate("/salesreport");
  };

  return (
    <div className="p-3 rounded-md shadow-2xl">
      {/* Header + Go Back + Download */}
      <div className="w-full bg-gray-300 flex justify-between items-center px-3 py-2">
        <div className="flex items-center space-x-3">
          <button
            onClick={handleGoBack}
            className="bg-blue-700 text-white px-3 font-bold text-[12px] rounded-sm py-1 hover:bg-blue-600 transition"
          >
            GO BACK
          </button>
          <h2 className="font-semibold">Sale Report Super List</h2>
        </div>

        <button
          onClick={downloadExcel}
          className="bg-blue-700 text-white px-3 font-bold text-[12px] rounded-sm py-1 hover:bg-blue-600 transition duration-200"
        >
          DOWNLOAD
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto mt-3">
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
                  Super Name
                </th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">
                  Company Name
                </th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">
                  Keys
                </th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">
                  Keys Remarks
                </th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">
                  Date
                </th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">
                  Key Type
                </th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">
                  Transaction Type
                </th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {salesData.length === 0 ? (
                <tr>
                  <td
                    colSpan="9"
                    className="px-3 py-6 text-center text-gray-500 italic"
                  >
                    No data found
                  </td>
                </tr>
              ) : (
                salesData.slice(0, entriesPerPage).map((item, index) => (
                  <tr
                    key={index}
                    className={`hover:bg-blue-100 ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    } transition-colors`}
                  >
                    <td className="px-3 py-2 border-b border-gray-200">
                      {index + 1}
                    </td>
                    <td className="px-3 py-2 border-b border-gray-200">
                      {item.super_distributor_name}
                    </td>
                    <td className="px-3 py-2 border-b border-gray-200">
                      {item.company_name}
                    </td>
                    <td className="px-3 py-2 border-b border-gray-200">
                      {item.keys}
                    </td>
                    <td className="px-3 py-2 border-b border-gray-200">
                      {item.remarks || "-"}
                    </td>
                    <td className="px-3 py-2 border-b border-gray-200">
                      {item.date}
                    </td>
                    <td className="px-3 py-2 border-b border-gray-200">
                      {item.key_type}
                    </td>
                    <td className="px-3 py-2 border-b border-gray-200 text-green-600 font-semibold">
                      {item.transaction_type}
                    </td>
                    <td className="px-3 py-2 border-b border-gray-200">
                      <button
                        onClick={() => handleView(item.super_distributor_id)}
                        className="text-white px-2 py-1 rounded-md bg-blue-700 hover:bg-blue-800"
                      >
                        View
                      </button>
                    </td>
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

export default SuperDistributorSalesList;
