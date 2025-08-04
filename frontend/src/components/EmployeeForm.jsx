import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  dob: z.string().min(1, "DOB is required"),
  designation: z.string().min(2),
  department: z.string().min(2),
  gender: z.enum(["Male", "Female", "Other"]),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 chars"),
  phone: z.string().min(10, "Phone is required"),
  image: z.any().optional(),
});

export default function EmployeeForm({ onSubmit, onCancel, initialValues }) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: initialValues?.name || "",
      dob: initialValues?.dob || "",
      designation: initialValues?.designation || "",
      department: initialValues?.department || "",
      gender: initialValues?.gender || "Male",
      email: initialValues?.email || "",
      password: "",
      phone: initialValues?.phone || "",
    },
  });

  const imageFile = watch("image");
  const [imagePreview, setImagePreview] = useState(
    initialValues?.image || null
  );

  useEffect(() => {
    if (imageFile && imageFile[0]) {
      const fileReader = new FileReader();
      fileReader.onload = () => setImagePreview(fileReader.result);
      fileReader.readAsDataURL(imageFile[0]);
    }
  }, [imageFile]);

  const onFormSubmit = (data) => {
    const formData = {
      ...data,
      id: initialValues?._id || Date.now(),
      image: imagePreview,
    };
    onSubmit(formData);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6 pb-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Full Name</label>
          <input {...register("name")} className="w-full border rounded p-2" />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium">Date of Birth</label>
          <input
            type="date"
            {...register("dob")}
            className="w-full border rounded p-2"
          />
          {errors.dob && (
            <p className="text-red-500 text-sm">{errors.dob.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium">Designation</label>
          <input
            {...register("designation")}
            className="w-full border rounded p-2"
          />
          {errors.designation && (
            <p className="text-red-500 text-sm">{errors.designation.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium">Department</label>
          <input
            {...register("department")}
            className="w-full border rounded p-2"
          />
          {errors.department && (
            <p className="text-red-500 text-sm">{errors.department.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium">Gender</label>
          <select {...register("gender")} className="w-full border rounded p-2">
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium">Phone Number</label>
          <input {...register("phone")} className="w-full border rounded p-2" />
          {errors.phone && (
            <p className="text-red-500 text-sm">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium">Email</label>
          <input
            type="email"
            {...register("email")}
            className="w-full border rounded p-2"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium">Password</label>
          <input
            type="password"
            {...register("password")}
            className="w-full border rounded p-2"
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password.message}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium">Image</label>
          <input
            type="file"
            {...register("image")}
            className="w-full border rounded p-2"
          />
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Preview"
              className="w-24 h-24 mt-2 rounded object-cover border"
            />
          )}
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
        >
          {initialValues ? "Update" : "Add"} Employee
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="border px-4 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
