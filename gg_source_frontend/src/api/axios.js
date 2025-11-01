import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:5000", // backend base URL
  withCredentials: true, // allow sending cookies/tokens if needed
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;