import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";

export default function UserLogin({setToken}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const res = await api.post("/login/", {
        username,
        password,
      });

      // Save token to localStorage and setToken state
     
      localStorage.setItem("token",res.data.token);
      setToken(res.data.token);
      localStorage.setItem(
        "userInfo",
        JSON.stringify({
          username: res.data.user.username,
          role: res.data.user.role,
          department: res.data.user.department,
          id: res.data.user.id,
        })
      );

      setSuccess("✅ Logged in successfully!");
      navigate("/"); // Redirect to homepage after successful login
    } catch (err) {
      if (err.response && err.response.data) {
        setError(
          err.response.data.detail || "❌ Invalid credentials. Please try again."
        );
      } else {
        setError("❌ Something went wrong. Please try again.");
      }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-lg w-[350px] space-y-4"
      >
        <h2 className="text-2xl font-bold text-center text-gray-700">Login</h2>

        {/* Username */}
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        {/* Error */}
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        {/* Success */}
        {success && <p className="text-green-600 text-sm text-center">{success}</p>}

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded cursor-pointer hover:bg-blue-700 transition"
        >
          Login
        </button>

        {/* Register button */}
        <button
          onClick={() => navigate("/register")}
          className="w-full bg-green-600 cursor-pointer text-white py-2 rounded hover:bg-green-700 transition"
        >
          Register
        </button>
      </form>
    </div>
  );
}
