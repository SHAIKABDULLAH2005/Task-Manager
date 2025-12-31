import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/tasks",
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

// API functions
export const getTasks = () => API.get("/");
export const createTask = (taskData) => API.post("/", taskData);
export const updateTask = (id, taskData) => API.put(`/${id}`, taskData);
export const deleteTask = (id) => API.delete(`/${id}`);
