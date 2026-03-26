import axios from "axios";

export const axiosClient = axios.create({
  baseURL: "http://localhost:5191/api/v1",
});

axiosClient.interceptors.request.use((config) => {
  const userStr = localStorage.getItem("user");
  const token = userStr ? JSON.parse(userStr).token : null;   
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default axiosClient;