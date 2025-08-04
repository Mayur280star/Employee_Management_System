// import React, { useState, useEffect } from "react";
// import { useForm } from "react-hook-form";
// import { createEmployee, updateEmployee } from "../services/employeeService";

// const EmployeeFormDrawer = ({
//   isOpen,
//   onClose,
//   editingEmployee,
//   refreshList,
// }) => {
//   const { register, handleSubmit, reset, setValue, watch } = useForm();

//   const [imagePreview, setImagePreview] = useState(null);
//   const isEditMode = !!editingEmployee;

//   useEffect(() => {
//     if (editingEmployee) {
//       const fields = [
//         "name",
//         "email",
//         "phone",
//         "dob",
//         "gender",
//         "department",
//         "designation",
//       ];
//       fields.forEach((field) => setValue(field, editingEmployee[field]));
//       setImagePreview(editingEmployee.image); // existing image URL
//     } else {
//       reset();
//       setImagePreview(null);
//     }
//   }, [editingEmployee, setValue, reset]);

//   const onSubmit = async (data) => {
//     const formData = new FormData();
//     Object.entries(data).forEach(([key, value]) => {
//       formData.append(key, value);
//     });
//     if (data.image && data.image[0]) {
//       formData.set("image", data.image[0]);
//     }

//     try {
//       if (isEditMode) {
//         await updateEmployee(editingEmployee._id, formData);
//       } else {
//         await createEmployee(formData);
//       }
//       onClose();
//       refreshList();
//     } catch (err) {
//       console.error("Error saving employee", err);
//     }
//   };

//   return (
//     isOpen && (
//       <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//         <form
//           onSubmit={handleSubmit(onSubmit)}
//           className="bg-white p-6 rounded-lg w-full max-w-md space-y-4"
//         >
//           <h2 className="text-xl font-bold">
//             {isEditMode ? "Edit Employee" : "Add Employee"}
//           </h2>

//           <input
//             {...register("name")}
//             placeholder="Name"
//             className="w-full border p-2"
//             required
//           />
//           <input
//             {...register("email")}
//             placeholder="Email"
//             className="w-full border p-2"
//             required
//           />
//           <input
//             {...register("phone")}
//             placeholder="Phone"
//             className="w-full border p-2"
//             required
//           />
//           <input
//             type="date"
//             {...register("dob")}
//             className="w-full border p-2"
//           />
//           <select {...register("gender")} className="w-full border p-2">
//             <option value="">Select Gender</option>
//             <option value="Male">Male</option>
//             <option value="Female">Female</option>
//           </select>
//           <input
//             {...register("department")}
//             placeholder="Department"
//             className="w-full border p-2"
//           />
//           <input
//             {...register("designation")}
//             placeholder="Designation"
//             className="w-full border p-2"
//           />

//           <input
//             type="file"
//             {...register("image")}
//             accept="image/*"
//             onChange={(e) => {
//               const file = e.target.files[0];
//               if (file) {
//                 const reader = new FileReader();
//                 reader.onloadend = () => setImagePreview(reader.result);
//                 reader.readAsDataURL(file);
//               }
//             }}
//             className="w-full"
//           />
//           {imagePreview && (
//             <img
//               src={imagePreview}
//               alt="Preview"
//               className="h-24 w-24 object-cover rounded"
//             />
//           )}

//           <div className="flex justify-between mt-4">
//             <button
//               type="submit"
//               className="bg-blue-500 text-white px-4 py-2 rounded"
//             >
//               {isEditMode ? "Update" : "Add"}
//             </button>
//             <button
//               onClick={onClose}
//               type="button"
//               className="bg-gray-300 px-4 py-2 rounded"
//             >
//               Cancel
//             </button>
//           </div>
//         </form>
//       </div>
//     )
//   );
// };

// export default EmployeeFormDrawer;
import { useState, useEffect } from "react";

export default function EmployeeFormDrawer({
  isOpen,
  onClose,
  onSubmit,
  initialValues,
}) {
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    gender: "",
    department: "",
    designation: "",
    email: "",
    phone: "",
    password: "",
    image: null,
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [existingImageName, setExistingImageName] = useState(null);

  useEffect(() => {
    if (initialValues) {
      const {
        name,
        dob,
        gender,
        department,
        designation,
        email,
        phone,
        password,
        image,
      } = initialValues;

      setFormData({
        name: name || "",
        dob: dob ? dob.split("T")[0] : "",
        gender: gender || "",
        department: department || "",
        designation: designation || "",
        email: email || "",
        phone: phone || "",
        password: password || "",
        image: null,
      });

      if (image) {
        setImagePreview(`http://localhost:5000/uploads/${image}`);
        setExistingImageName(image);
      }
    } else {
      resetForm();
    }
  }, [initialValues]);

  const resetForm = () => {
    setFormData({
      name: "",
      dob: "",
      gender: "",
      department: "",
      designation: "",
      email: "",
      phone: "",
      password: "",
      image: null,
    });
    setImagePreview(null);
    setExistingImageName(null);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image" && files.length > 0) {
      const file = files[0];
      setFormData((prev) => ({ ...prev, image: file }));

      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);

      setExistingImageName(null); // discard old image
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      if (key === "image" && value) {
        payload.append("image", value);
      } else {
        payload.append(key, value);
      }
    });

    if (existingImageName) {
      payload.append("existingImage", existingImageName);
    }

    onSubmit(payload, !!initialValues, initialValues?._id);
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-end z-50">
      <div className="w-full max-w-md bg-white h-full overflow-y-auto p-6">
        <h2 className="text-xl font-bold mb-4">
          {initialValues ? "Edit" : "Add"} Employee
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { label: "Name", name: "name" },
            { label: "DOB", name: "dob", type: "date" },
            { label: "Designation", name: "designation" },
            { label: "Department", name: "department" },
            { label: "Email", name: "email", type: "email" },
            { label: "Phone", name: "phone" },
            { label: "Password", name: "password", type: "password" },
          ].map(({ label, name, type = "text" }) => (
            <div key={name}>
              <label className="block text-sm font-medium mb-1">{label}</label>
              <input
                type={type}
                name={name}
                value={formData[name]}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
                required
              />
            </div>
          ))}

          <div>
            <label className="block text-sm font-medium mb-1">Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            >
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Image</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              className="w-full"
            />
            {imagePreview && (
              <img
                src={imagePreview}
                alt="Preview"
                className="mt-2 w-32 h-32 object-cover rounded border"
              />
            )}
          </div>

          <div className="flex justify-end space-x-2">
            <button
              type="button"
              onClick={() => {
                resetForm();
                onClose();
              }}
              className="px-4 py-2 border rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              {initialValues ? "Update" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
