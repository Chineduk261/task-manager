import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api"
});
function getUserId() {
  const userId = localStorage.getItem('userId');
  return userId;
}

export { api, getUserId };