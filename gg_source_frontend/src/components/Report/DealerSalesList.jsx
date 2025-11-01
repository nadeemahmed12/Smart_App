import React, { useState, useEffect } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { useParams, useNavigate } from "react-router-dom";

const DealerSalesList = () => {
  const { distributorId } = useParams(); // 👈 from route /salesreport/dealers/:distributorId
  const [salesData, setSalesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const navigate = useNavigate();

  // 🔹 Fetch Dealer Sales Data
  const fetchDealerSales = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:5000/api/admin/sales/dealers/${distributorId}`
      );
      setSalesData(res.data || []);
    } catch (err) {
      console.error("Error fetching dealer sales:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDealerSales();
  }, [distributorId]);

  // 🔹 Download Excel
  const downloadExcel = () => {
    if (!salesData.length) {
      alert("No data available to download!");
      return;
    }

    const worksheet = XLSX.utils.json_to_sheet(salesData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Dealer Sales Report");

    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const fileData = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    saveAs(fileData, "dealer_sales_report.xlsx");
  };

  // 🔹 Handle Go Back (to Distributor Sales page)
  const handleGoBack = () => {
    navigate("/salesreport/superdistributors"); // Go one level up (can also navigate(`/salesreport/distributors/${superDistributorId}`) if needed)
  };

  return (
    <div className="p-3 rounded-md shadow-2xl">
      {/* Header */}
      <div className="w-full bg-gray-300 flex justify-between items-center px-3 py-2">
        <div className="flex items-center space-x-3">
          <button
            onClick={handleGoBack}
            className="bg-blue-700 text-white px-3 font-bold text-[12px] rounded-sm py-1 hover:bg-blue-600 transition"
          >
            GO BACK
          </button>
          <h2 className="font-semibold">Dealer Sales Report List</h2>
        </div>

        <button
          onClick={downloadExcel}
          className="bg-blue-700 text-white px-3 font-bold text-[12px] rounded-sm py-1 hover:bg-blue-600 transition duration-200"
        >
          DOWNLOAD
        </button>
      </div>

      {/* Table Section */}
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
                  Dealer Name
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
              </tr>
            </thead>

            <tbody>
              {salesData.length === 0 ? (
                <tr>
                  <td
                    colSpan="8"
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
                      {item.dealer_name}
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

export default DealerSalesList;
