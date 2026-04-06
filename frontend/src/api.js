import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api/v1";

export const api = axios.create({
  baseURL: API_URL,
  timeout: 8000,
});

export const fetchTodos = () => api.get("/todos");
export const createTodo = (payload) => api.post("/todos", payload);
export const updateTodo = (id, payload) => api.put(`/todos/${id}`, payload);
export const deleteTodo = (id) => api.delete(`/todos/${id}`);
