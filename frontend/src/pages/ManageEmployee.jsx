import { useState, useEffect } from "react";
import axios from "axios";
import EmployeeCard from "../components/EmployeeCard";
import EmployeeFormDrawer from "../components/EmployeeFormDrawer";
import SalaryModal from "../components/SalaryModal";

export default function ManageEmployee() {
  const [employees, setEmployees] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showDrawer, setShowDrawer] = useState(false);
  const [salaryEmp, setSalaryEmp] = useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/employees");
      setEmployees(res.data);
    } catch (err) {
      console.error("Error fetching employees", err);
    }
  };

  const handleSubmit = async (formData, isEdit, id) => {
    try {
      let res;
      if (isEdit && id) {
        res = await axios.put(
          `http://localhost:5000/api/employees/${id}`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        setEmployees((prev) => prev.map((e) => (e._id === id ? res.data : e)));
      } else {
        res = await axios.post(
          "http://localhost:5000/api/employees",
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        setEmployees((prev) => [...prev, res.data]);
      }
      setShowDrawer(false);
      setSelected(null);
    } catch (err) {
      console.error("Error saving employee", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/employees/${id}`);
      setEmployees((prev) => prev.filter((e) => e._id !== id));
    } catch (err) {
      console.error("Error deleting employee", err);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Manage Employees</h1>
        <button
          onClick={() => {
            setSelected(null);
            setShowDrawer(true);
          }}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-500 transition"
        >
          + Add Employee
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {employees.map((emp) => (
          <EmployeeCard
            key={emp._id}
            employee={emp}
            onEdit={() => {
              setSelected(emp);
              setShowDrawer(true);
            }}
            onDelete={() => handleDelete(emp._id)}
            onViewSalary={() => setSalaryEmp(emp)}
          />
        ))}
      </div>

      

      <EmployeeFormDrawer
        isOpen={showDrawer}
        onClose={() => {
          setShowDrawer(false);
          setSelected(null);
        }}
        onSubmit={handleSubmit}
        initialValues={selected}
      />

      {salaryEmp && (
        <SalaryModal employee={salaryEmp} onClose={() => setSalaryEmp(null)} />
      )}
    </div>
  );
}
