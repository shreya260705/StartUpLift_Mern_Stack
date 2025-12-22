import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:5000/api", // 🔹 Adjust this to your backend URL
  withCredentials: true, // 🔹 If you use cookies/sessions
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;
