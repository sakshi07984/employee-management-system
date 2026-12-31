import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/employees",
});

// Get all employees
export const getEmployees = async () => {
  const response = await API.get("/");
  return response.data.data;
};

// Get single employee
export const getEmployeeById = async (id) => {
  const response = await API.get(`/${id}`);
  return response.data.data;
};

// Add employee
export const addEmployee = async (employeeData) => {
  const response = await API.post("/", employeeData);
  return response.data;
};

// Update employee
export const updateEmployee = async (id, employeeData) => {
  const response = await API.put(`/${id}`, employeeData);
  return response.data;
};

// Delete employee
export const deleteEmployee = async (id) => {
  const response = await API.delete(`/${id}`);
  return response.data;
};

export default API;