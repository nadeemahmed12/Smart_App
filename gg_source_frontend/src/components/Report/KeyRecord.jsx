import React, { useState, useEffect } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const KeyRecord = () => {
  const [activation, setActivation] = useState([]); // table data
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch data from API
  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/keyrecordreport");
      setActivation(res.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 🔹 Filtered data (currently no filters, so same as activation)
  const filteredData = activation;

  // 🔹 Download Excel
  const downloadExcel = () => {
    if (!filteredData.length) {
      alert("No data available to download!");
      return;
    }

    const worksheet = XLSX.utils.json_to_sheet(filteredData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Key Record Report");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const fileData = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    saveAs(fileData, "keyrecord_report.xlsx");
  };

  return (
    <div className="p-2 rounded-md shadow-2xl">
      {/* Header */}
      <div className="w-full py-2 flex justify-between bg-gray-300">
        <h2 className="px-2 font-semibold">Key Record</h2>
        <button
          onClick={downloadExcel}
          className="bg-blue-700 text-white px-3 mr-2 font-bold text-[12px] rounded-sm py-0.5"
        >
          Download
        </button>
      </div>

      {/* Table */}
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
                  Keys
                </th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">
                  Transaction Type
                </th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">
                  Key Type
                </th>
                <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">
                  Assigned Date
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredData.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    className="px-3 py-6 text-center text-gray-500 italic"
                  >
                    No data found
                  </td>
                </tr>
              ) : (
                filteredData.map((item, index) => (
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
                      {item.keys}
                    </td>
                    <td className="px-3 py-2 border-b border-gray-200">
                      {item.transactionType}
                    </td>
                    <td className="px-3 py-2 border-b border-gray-200">
                      {item.keyType}
                    </td>
                    <td className="px-3 py-2 border-b border-gray-200">
                      {item.assignedDate}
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

export default KeyRecord;
