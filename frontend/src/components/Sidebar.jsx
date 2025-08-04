import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div
      className="w-64 fixed top-0 left-0 h-full 
                    bg-gradient-to-b from-green-600 to-olive 
                    dark:from-gray-900 dark:to-gray-800 
                    text-white shadow-lg transition-colors duration-300"
    >
      <div className="p-6 text-2xl font-bold text-olive-light dark:text-olive-light">
        Admin Panel
      </div>
      <nav className="flex flex-col space-y-2 px-4">
        {/* Manage Employee */}
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `p-2 rounded transition-colors duration-300 
            ${
              isActive
                ? "bg-olive-light text-gray-900 font-semibold"
                : "hover:bg-olive-light hover:text-gray-900"
            }`
          }
        >
          Manage Employee
        </NavLink>

        {/* Manage Salary */}
        <NavLink
          to="/dashboard/salary"
          className={({ isActive }) =>
            `p-2 rounded transition-colors duration-300 
            ${
              isActive
                ? "bg-olive-light text-gray-900 font-semibold"
                : "hover:bg-olive-light hover:text-gray-900"
            }`
          }
        >
          Manage Salary
        </NavLink>
      </nav>
    </div>
  );
}
