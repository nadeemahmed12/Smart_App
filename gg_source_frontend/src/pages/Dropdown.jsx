// src/components/Dropdown.js
import React, { useState, useRef, useEffect } from "react";

const Dropdown = ({ label, options = [], value = "", onChange, placeholder }) => {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  // close on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <div ref={wrapperRef} className="relative w-full max-w-md">
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>

      {/* Visible selected box */}
      <div
        className="border border-gray-500 rounded-sm px-2 py-1 bg-white cursor-pointer flex justify-between items-center"
        onClick={() => setOpen((s) => !s)}
      >
        <span className={`${value ? "text-gray-900" : "text-gray-400"}`}>
          {value || (placeholder || `Select ${label}`)}
        </span>

        <svg
          className={`w-4 h-4 transform transition-transform ${open ? "rotate-180" : ""}`}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      {/* Dropdown list (custom div) */}
      {open && (
        <div className="absolute left-0 right-0 mt-1 z-50 bg-white border border-gray-300 rounded-sm shadow-md max-h-40 overflow-y-auto">
          {options.length === 0 ? (
            <div className="px-3 py-2 text-sm text-gray-500">No options</div>
          ) : (
            options.map((opt, idx) => (
              <div
                key={idx}
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
                className="px-3 py-2 cursor-pointer hover:bg-red-50 text-sm"
              >
                {opt}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
