
import { Edit, Trash2, DollarSign } from "lucide-react";

export default function EmployeeCard({
  employee,
  onEdit,
  onDelete,
  onViewSalary,
}) {
  const confirmDelete = () => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      onDelete();
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-4 flex flex-col items-center text-center">
      {employee?.image ? (
        <img
          src={
            employee.image.startsWith("data:image")
              ? employee.image
              : `http://localhost:5000/uploads/${employee.image}`
          }
          alt={employee.name || "Employee"}
          className="w-24 h-24 rounded-full object-cover mb-2"
        />
      ) : (
        <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center mb-2 text-gray-500">
          No Image
        </div>
      )}

      <h3 className="font-semibold">{employee.name || "Unnamed"}</h3>
      <p className="text-sm text-gray-500">
        {employee.designation || "No Designation"}
      </p>

      <div className="flex gap-3 mt-4">
        <button onClick={onEdit} className="text-blue-600">
          <Edit />
        </button>
        <button onClick={confirmDelete} className="text-red-600">
          <Trash2 />
        </button>
        <button onClick={onViewSalary} className="text-green-600">
          <DollarSign />
        </button>
      </div>
    </div>
  );
}
