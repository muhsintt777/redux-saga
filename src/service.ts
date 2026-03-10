import { api } from "./api";

const getAllTodo = async () => {
  const response = await api.get("/todo");
  return response.data.data;
};

const addTodo = async (text: string) => {
  const response = await api.post("/todo", { text });
  return response.data.data;
};

const updateTodo = async (newData) => {
  const response = await api.put("/todo", newData);
  return response.data.data;
};

const removeTodo = async (id: string) => {
  const response = await api.delete(`/todo/${id}`);
  return response.data.data;
};

export const todoService = {
  getAllTodo,
  addTodo,
  updateTodo,
  removeTodo,
};
