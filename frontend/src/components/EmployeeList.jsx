

import React, { useEffect, useState } from "react";
import { getEmployees, deleteEmployee } from "../services/employeeService";
import EmployeeFormDrawer from "./EmployeeFormDrawer";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const fetchEmployees = async () => {
    try {
      const data = await getEmployees();
      setEmployees(data);
    } catch (err) {
      console.error("Error fetching employees:", err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteEmployee(id);
      fetchEmployees(); 
    } catch (err) {
      console.error("Error deleting employee:", err);
    }
  };

  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    setIsDrawerOpen(true);
  };

  const handleFormClose = () => {
    setIsDrawerOpen(false);
    setEditingEmployee(null);
    fetchEmployees(); 
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Employee List</h2>

      {employees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        <ul className="space-y-4">
          {employees.map((emp) => (
            <li
              key={emp._id}
              className="border p-4 rounded shadow flex items-center space-x-4"
            >
              {/* Image */}
              {emp.image && (
                <img
                  src={emp.image}
                  alt={emp.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
              )}

              {/* Employee Info */}
              <div className="flex-grow">
                <h3 className="text-lg font-semibold">{emp.name}</h3>
                <p>Email: {emp.email}</p>
                <p>Phone: {emp.phone}</p>
                <p>Department: {emp.department}</p>
                <p>Designation: {emp.designation}</p>
              </div>

              {/* Action Buttons */}
              <div className="space-x-2">
                <button
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                  onClick={() => handleEdit(emp)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 text-white px-3 py-1 rounded"
                  onClick={() => handleDelete(emp._id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Form Drawer for Editing */}
      <EmployeeFormDrawer
        isOpen={isDrawerOpen}
        onClose={handleFormClose}
        editingEmployee={editingEmployee}
      />
    </div>
  );
};

export default EmployeeList;
