import React, { useState } from "react";
import usePostData from "../hooks/usePostData";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";

export default function UserRegister() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    password1: "",
    department: "",
    organization: "",
    gender: "",
    studentId: "",
    phoneNumber: "",
    profilePicture: null,
  });

  const [errors, setErrors] = useState({});
  const { postData, data, loading } = usePostData("/register/");
  const navigate = useNavigate();

  // handle input changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  // simple validation
  const validateForm = () => {
    let newErrors = {};

    if (!formData.username) newErrors.username = "Username is required.";
    if (!formData.email) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format.";
    }

    if (!formData.password) newErrors.password = "Password is required.";
    if (formData.password !== formData.password1)
      newErrors.password1 = "Passwords do not match.";

    if (!formData.department) newErrors.department = "Please select a department.";
    if (!formData.organization) newErrors.organization = "Please select an organization.";
    if (!formData.gender) newErrors.gender = "Please select a gender.";

    if (formData.phoneNumber && !/^\d+$/.test(formData.phoneNumber)) {
      newErrors.phone_number = "Phone number must contain only digits.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // create FormData
    const payload = new FormData();
    for (let key in formData) {
      if (formData[key] !== null) {
        if (key === "phoneNumber") {
          payload.append("phone_number", formData[key]);
        } else {
          payload.append(key, formData[key]);
        }
      }
    }

    // send register request
    const res = await postData("/register/", payload, {
      "Content-Type": "multipart/form-data",
    });

    // backend returned validation errors
    if (res && typeof res === "object" && !(res.id || res.user_id)) {
      setErrors(res);
      return;
    }

    // success → auto login
    if (res && (res.id || res.user_id)) {
      setErrors({});
      alert(res.message ? `✅ ${res.message}` : "✅ User registered successfully!");

      try {
        const response = await api.post("/login/", {
          username: formData.username,
          password: formData.password,
        });

        if (response.data && response.data.token) {
          // save token
          localStorage.setItem("token", response.data.token);

          // save user info
          if (response.data.user) {
            localStorage.setItem("user", JSON.stringify(response.data.user));
          }

          navigate("/"); // go to homepage
        } else {
          throw new Error("Login response missing token");
        }
      } catch (loginError) {
        console.error("Login failed:", loginError);
        alert("Registration succeeded but login failed. Please login manually.");
      }
    }
  };

  return (
    <div className="bg-emerald-100 min-h-screen flex items-center justify-center">
      <form
        className="bg-white rounded-lg shadow-lg p-6 w-[600px] space-y-4"
        onSubmit={handleSubmit}
      >
        <h2 className="text-2xl font-bold text-center mb-4">User Registration</h2>

        {/* Username */}
        <input
          type="text"
          name="username"
          placeholder="Username"
          className="w-full border rounded px-3 py-2"
          value={formData.username}
          onChange={handleChange}
          required
        />
        {errors.username && <p className="text-red-500 text-sm">{errors.username}</p>}

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full border rounded px-3 py-2"
          value={formData.email}
          onChange={handleChange}
          required
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full border rounded px-3 py-2"
          value={formData.password}
          onChange={handleChange}
          required
        />
        {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}

        {/* Confirm Password */}
        <input
          type="password"
          name="password1"
          placeholder="Confirm Password"
          className="w-full border rounded px-3 py-2"
          value={formData.password1}
          onChange={handleChange}
          required
        />
        {errors.password1 && <p className="text-red-500 text-sm">{errors.password1}</p>}

        {/* Department */}
        <select
          name="department"
          className="w-full border rounded px-3 py-2"
          value={formData.department}
          onChange={handleChange}
        >
          <option value="" disabled>Select Department</option>
          <option value="biology">Department of Biology</option>
          <option value="physics">Department of Physics</option>
          <option value="chemistry">Department of Chemistry</option>
        </select>
        {errors.department && <p className="text-red-500 text-sm">{errors.department}</p>}

        {/* Organization */}
        <select
          name="organization"
          className="w-full border rounded px-3 py-2"
          value={formData.organization}
          onChange={handleChange}
        >
          <option value="" disabled>Select Organization</option>
          <option value="biology_club">Biology Club</option>
          <option value="physics_society">Physics Society</option>
        </select>
        {errors.organization && <p className="text-red-500 text-sm">{errors.organization}</p>}

        {/* Gender */}
        <select
          name="gender"
          className="w-full border rounded px-3 py-2"
          value={formData.gender}
          onChange={handleChange}
        >
          <option value="" disabled>Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        {errors.gender && <p className="text-red-500 text-sm">{errors.gender}</p>}

        {/* Student ID */}
        <input
          type="text"
          name="studentId"
          placeholder="Student ID"
          className="w-full border rounded px-3 py-2"
          value={formData.studentId}
          onChange={handleChange}
        />

        {/* Phone Number */}
        <input
          type="text"
          name="phoneNumber"
          placeholder="Phone Number"
          className="w-full border rounded px-3 py-2"
          value={formData.phoneNumber}
          onChange={handleChange}
        />
        {errors.phone_number && <p className="text-red-500 text-sm">{errors.phone_number}</p>}

        {/* Profile Picture */}
        <input
          type="file"
          name="profilePicture"
          accept="image/*"
          className="w-full"
          onChange={handleChange}
        />

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          {loading ? "Registering..." : "Register"}
        </button>

        {/* Success */}
        {data && (data.id || data.user_id) && (
          <p className="text-green-600 text-sm">
            ✅ {data.message ? data.message : "Registered Successfully!"}
          </p>
        )}
      </form>
    </div>
  );
}
