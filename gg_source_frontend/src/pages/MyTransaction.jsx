import React, { useState, useEffect } from "react";
import axios from "axios";

const MyTransaction = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [deviceStatusFilter, setDeviceStatusFilter] = useState("All"); // ✅ Added
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [loading, setLoading] = useState(false);
  const [transactions, setTransactions] = useState([]);

  // ✅ Fetch Data from API
  useEffect(() => {
    const fetchTransactions = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          "http://localhost:5000/api/transaction/list"
        );
        setTransactions(response.data || []);
      } catch (err) {
        console.error("Error fetching transaction list:", err);
        setTransactions([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  // ✅ Filter Logic
  const filtered = transactions.filter((t) => {
    const matchesSearch =
      searchTerm === "" ||
      t.name?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDeviceType =
      deviceStatusFilter === "All" || t.keytype === deviceStatusFilter;

    const matchesFromDate =
      fromDate === "" || new Date(t.date) >= new Date(fromDate);

    const matchesToDate = toDate === "" || new Date(t.date) <= new Date(toDate);

    return (
      matchesSearch && matchesDeviceType && matchesFromDate && matchesToDate
    );
  });

  // ✅ Handle Apply (optional, here it doesn’t change state)
  const handleApply = () => {
    // You can implement server-side filters here if needed
    console.log("Applied filters:", {
      searchTerm,
      fromDate,
      toDate,
      deviceStatusFilter,
    });
  };

  return (
    <div className="bg-white p-2 space-y-4 rounded-md shadow-sm">
      {/* Header */}
      <div className="bg-gray-200 p-2">
        <h1 className="text-sm font-bold text-gray-800">My Transaction</h1>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {/* Search by Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Name
          </label>
          <input
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-64 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Sorted By */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Sorted By:
          </label>
          <div className="flex gap-1 flex-nowrap">
            {["All", "Smart", "Ultra Smart"].map((status) => (
              <button
                key={status}
                onClick={() => setDeviceStatusFilter(status)}
                className={`px-3 py-1 rounded-full text-xs font-medium capitalize transition whitespace-nowrap ${
                  deviceStatusFilter === status
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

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

        {/* Apply Button */}
        <div className="flex justify-center items-center gap-2 col-span-4">
          <button
            onClick={handleApply}
            className="px-6 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            APPLY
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
        "Keys",
        "Keys Remarks",
        "Date",
        "Key Type",
        "Transaction Type",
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
          <td className="px-3 py-2 border-b border-gray-200">{d.keys || "-"}</td>
          <td className="px-3 py-2 border-b border-gray-200">{d.keysremarks || "-"}</td>
          <td className="px-3 py-2 border-b border-gray-200">{d.date || "-"}</td>
          <td className="px-3 py-2 border-b border-gray-200">{d.keytype || "-"}</td>
          <td className="px-3 py-2 border-b border-gray-200">{d.transaction || "-"}</td>
        </tr>
      ))
    ) : (
      <tr>
        <td
          colSpan="7"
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

export default MyTransaction;
