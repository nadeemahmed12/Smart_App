import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axiosInstance from "../api/axios";

const DealerVerify = () => {
  const [dealer, setDealer] = useState(null);
  const query = new URLSearchParams(useLocation().search);
  const dealerId = query.get("dealerId");

  useEffect(() => {
    if (dealerId) {
      fetchDealer();
    }
  }, [dealerId]);

  const fetchDealer = async () => {
    try {
      const res = await axiosInstance.get(`/api/dealer/${dealerId}`);
      setDealer(res.data);
    } catch (err) {
      console.error("Error fetching dealer:", err);
    }
  };

  if (!dealer) return <div className="p-10 text-center">Loading dealer info...</div>;

  return (
    <div className="flex flex-col items-center p-10">
      <h1 className="text-2xl font-bold mb-4">Dealer Verification</h1>
      <div className="bg-white p-6 rounded-xl shadow-md text-left w-full max-w-md">
        <p><strong>Dealer ID:</strong> {dealer.id}</p>
        <p><strong>Name:</strong> {dealer.name}</p>
        <p><strong>Company:</strong> {dealer.company_name}</p>
        <p><strong>Mobile:</strong> {dealer.mobile}</p>
        <p><strong>Status:</strong> ✅ Verified Dealer</p>
      </div>
    </div>
  );
};

export default DealerVerify;
