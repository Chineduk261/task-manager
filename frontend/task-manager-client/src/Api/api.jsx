import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://task-manager-xuta.onrender.com/api",
});
function getUserId() {
  const userId = localStorage.getItem('userId');
  return userId;
}

export { api, getUserId };