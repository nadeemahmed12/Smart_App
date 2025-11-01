import AppLayout from "../layouts/AppLayout";
import React, { useState, useEffect } from "react";
import axios from "axios";

const MyAccount = () => {
  const [userData, setUserData] = useState({
    name: "",
    phoneNumber: "",
    email: "",
    address: "",
    dateOfBirth: "",
    company: "",
    owner: "",
  });

  // Simulate API call to get user data
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const res = await axios.post("http://localhost:5000/api/adminprofile");
        setUserData(res.data);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchUserData();
  }, []);

  return (
    <div className="max-w-md mx-auto mt-8 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">
        My Account
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-600">
            Name:
          </label>
          <p className="mt-1 text-gray-800">{userData.name}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Phone Number:
          </label>
          <p className="mt-1 text-gray-800">{userData.phoneNumber}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Email:
          </label>
          <p className="mt-1 text-gray-800">{userData.email}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Address:
          </label>
          <p className="mt-1 text-gray-800">{userData.address}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Date of Birth:
          </label>
          <p className="mt-1 text-gray-800">{userData.dateOfBirth}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Company:
          </label>
          <p className="mt-1 text-gray-800">{userData.company}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600">
            Owner:
          </label>
          <p className="mt-1 text-gray-800">{userData.owner}</p>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t flex justify-center">
        <button className="bg-blue-600 text-white py-2 px-8 rounded-md hover:bg-blue-700 transition duration-200 text-sm">
          Edit
        </button>
      </div>
    </div>
  );
};

export default MyAccount;
