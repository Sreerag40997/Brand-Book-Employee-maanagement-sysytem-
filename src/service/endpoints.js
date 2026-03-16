import axios from "axios";

const BASE_URL = "http://localhost:8080";

export const getEmployees = () => axios.get(`${BASE_URL}/employees`);

export const getEmployeeById = (id) =>
  axios.get(`${BASE_URL}/employees/${id}`);

export const createEmployee = (data) =>
  axios.post(`${BASE_URL}/employees`, data);

export const updateEmployee = (id, data) =>
  axios.put(`${BASE_URL}/employees/${id}`, data);

export const deleteEmployee = (id) =>
  axios.delete(`${BASE_URL}/employees/${id}`);
