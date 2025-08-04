import axios from "axios";

const BASE_URL = "http://localhost:5000/api/employees";

export const getEmployees = async () => {
  const res = await axios.get(BASE_URL);
  return res.data;
};

export const createEmployee = async (employeeFormData) => {
  const res = await axios.post(BASE_URL, employeeFormData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

export const updateEmployee = async (id, employeeFormData) => {
  const res = await axios.put(`${BASE_URL}/${id}`, employeeFormData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

export const deleteEmployee = async (id) => {
  const res = await axios.delete(`${BASE_URL}/${id}`);
  return res.data;
};
