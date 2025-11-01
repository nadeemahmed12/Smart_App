import React, { useState, useEffect, useRef } from "react";

const userData = {
  "SuperDist 1": { distributors: { "Distributor 1": ["Dealer 1", "Dealer 2"], "Distributor 2": ["Dealer 3"] } },
  "SuperDist 2": { distributors: { "Distributor 3": ["Dealer 4", "Dealer 5"] } },
  "SuperDist 3": { distributors: { "Distributor 4": ["Dealer 6"] } }
};

const CascadingDropdown = ({ onSelectionChange = () => {} }) => {
  const [selectedSuper, setSelectedSuper] = useState([]);
  const [selectedDistributor, setSelectedDistributor] = useState([]);
  const [selectedDealer, setSelectedDealer] = useState([]);
  const [openSuper, setOpenSuper] = useState(false);
  const [openDistributor, setOpenDistributor] = useState(false);
  const [openDealer, setOpenDealer] = useState(false);

  const superRef = useRef(null);
  const distRef = useRef(null);
  const dealerRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (superRef.current && !superRef.current.contains(e.target)) setOpenSuper(false);
      if (distRef.current && !distRef.current.contains(e.target)) setOpenDistributor(false);
      if (dealerRef.current && !dealerRef.current.contains(e.target)) setOpenDealer(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Reset child selections when parent changes
  useEffect(() => {
    const validDistributors = selectedSuper.flatMap(s => Object.keys(userData[s]?.distributors || {}));
    const filteredDistributors = selectedDistributor.filter(d => validDistributors.includes(d));
    if (filteredDistributors.length !== selectedDistributor.length) {
      setSelectedDistributor(filteredDistributors);
    }
  }, [selectedSuper]);

  useEffect(() => {
    const validDealers = selectedDistributor.flatMap(d => 
      selectedSuper.flatMap(s => userData[s]?.distributors[d] || [])
    );
    const filteredDealers = selectedDealer.filter(d => validDealers.includes(d));
    if (filteredDealers.length !== selectedDealer.length) {
      setSelectedDealer(filteredDealers);
    }
  }, [selectedDistributor, selectedSuper]);

  // Notify parent of selection changes
  useEffect(() => {
    onSelectionChange({
      superDistributor: selectedSuper,
      distributor: selectedDistributor,
      dealer: selectedDealer,
    });
  }, [selectedSuper, selectedDistributor, selectedDealer]);

  const toggleSelect = (array, value, setter) => {
    const newArray = array.includes(value) ? array.filter(i => i !== value) : [...array, value];
    setter(newArray);
  };

  const availableDistributors = [...new Set(selectedSuper.flatMap(s => Object.keys(userData[s]?.distributors || {})))];
  const availableDealers = [...new Set(selectedDistributor.flatMap(d => 
    selectedSuper.flatMap(s => userData[s]?.distributors[d] || [])
  ))];

  return (
    <div className="space-y-4 p-6 max-w-md">
      {/* SuperDistributor */}
      <div className="relative" ref={superRef}>
        <label className="block text-gray-700 font-medium mb-1">Super Distributor</label>
        <div
          onClick={() => setOpenSuper(!openSuper)}
          className="border border-gray-300 rounded px-3 py-2 cursor-pointer bg-white hover:border-gray-400"
        >
          {selectedSuper.length > 0 ? selectedSuper.join(", ") : "Select Super Distributor"}
        </div>
        {openSuper && (
          <div className="absolute z-50 w-full bg-white border rounded shadow-lg mt-1 max-h-40 overflow-auto">
            {Object.keys(userData).map(s => (
              <div
                key={s}
                className={`px-3 py-2 cursor-pointer hover:bg-gray-100 ${selectedSuper.includes(s) ? "bg-blue-100" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSelect(selectedSuper, s, setSelectedSuper);
                }}
              >
                {s}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Distributor */}
      <div className="relative" ref={distRef}>
        <label className="block text-gray-700 font-medium mb-1">Distributor</label>
        <div
          onClick={() => selectedSuper.length > 0 && setOpenDistributor(!openDistributor)}
          className={`border border-gray-300 rounded px-3 py-2 ${selectedSuper.length > 0 ? "cursor-pointer bg-white hover:border-gray-400" : "cursor-not-allowed bg-gray-100"}`}
        >
          {selectedDistributor.length > 0 ? selectedDistributor.join(", ") : "Select Distributor"}
        </div>
        {openDistributor && availableDistributors.length > 0 && (
          <div className="absolute z-50 w-full bg-white border rounded shadow-lg mt-1 max-h-40 overflow-auto">
            {availableDistributors.map(d => (
              <div
                key={d}
                className={`px-3 py-2 cursor-pointer hover:bg-gray-100 ${selectedDistributor.includes(d) ? "bg-blue-100" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSelect(selectedDistributor, d, setSelectedDistributor);
                }}
              >
                {d}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Dealer */}
      <div className="relative" ref={dealerRef}>
        <label className="block text-gray-700 font-medium mb-1">Dealer</label>
        <div
          onClick={() => selectedDistributor.length > 0 && setOpenDealer(!openDealer)}
          className={`border border-gray-300 rounded px-3 py-2 ${selectedDistributor.length > 0 ? "cursor-pointer bg-white hover:border-gray-400" : "cursor-not-allowed bg-gray-100"}`}
        >
          {selectedDealer.length > 0 ? selectedDealer.join(", ") : "Select Dealer"}
        </div>
        {openDealer && availableDealers.length > 0 && (
          <div className="absolute z-50 w-full bg-white border rounded shadow-lg mt-1 max-h-40 overflow-auto">
            {availableDealers.map(d => (
              <div
                key={d}
                className={`px-3 py-2 cursor-pointer hover:bg-gray-100 ${selectedDealer.includes(d) ? "bg-blue-100" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSelect(selectedDealer, d, setSelectedDealer);
                }}
              >
                {d}
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

export default CascadingDropdown;