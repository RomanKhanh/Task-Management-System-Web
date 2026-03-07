import axios from "axios";

const API = "http://localhost:5000/api/subtasks";

export const fetchSubtasks = async (taskId) => {
  const res = await axios.get(`${API}/${taskId}`);
  console.log("SUBTASK API:", res.data);
  return res.data;
};

export const createSubtask = async (data) => {
  const res = await axios.post(API, data);
  return res.data;
};

export const updateSubtaskStatus = async (id, status) => {
  const res = await axios.put(`${API}/${id}/status`, { status });
  return res.data;
};

export const deleteSubtask = async (id) => {
  await axios.delete(`${API}/${id}`);
};