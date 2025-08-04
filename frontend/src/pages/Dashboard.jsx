import Sidebar from "../components/Sidebar";
import { Routes, Route } from "react-router-dom";
import ManageEmployee from "./ManageEmployee";
import ManageSalary from "../components/ManageSalary"; 

export default function Dashboard() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-64 w-full p-6 bg-olive-light dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen transition">
        <Routes>
          <Route path="/" element={<ManageEmployee />} />
          <Route path="/salary" element={<ManageSalary />} /> 
        </Routes>
      </main>
    </div>
  );
}
