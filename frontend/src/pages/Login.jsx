import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

export default function Login() {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();

  const onSubmit = () => {
    
    navigate("/dashboard");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-white">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-md p-8 rounded w-96 border"
      >
        <h2 className="text-2xl font-semibold mb-6 text-center text-gray-700 dark:text-gray-200">
          Admin Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 p-2 border border-gray-300 dark:border-gray-600 
             rounded focus:outline-none focus:border-blue-500 bg-white dark:bg-gray-800 
             text-gray-900 dark:text-gray-100"
        />

        <input
          {...register("password")}
          type="password"
          placeholder="Password"
          className="w-full mb-6 p-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition duration-300"
        >
          Login
        </button>
      </form>
    </div>
  );
}
