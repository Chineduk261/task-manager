import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
  withCredentials: true
});
function getUserId() {
  const userId = localStorage.getItem('userId');
  return userId;
}

export { api, getUserId };