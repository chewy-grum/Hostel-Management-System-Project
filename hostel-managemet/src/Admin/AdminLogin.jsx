import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/admin/login",
        formData
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);

      toast.success("Login successful! Welcome Admin");

      setTimeout(() => {
        navigate("/admin-dashboard");
      }, 1000);

    } catch (err) {
      console.log(err);
      toast.error("Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: "500px" }}>

      <h2 className="text-center text-primary fw-bold mb-2">
        Admin Login
      </h2>

      {/* 2 LINE DESCRIPTION */}
      <p className="text-center text-muted mb-4">
        Welcome to the Admin Control Panel.<br />
        Manage students, rooms, complaints & system analytics securely.
      </p>

      <div className="card shadow p-4">

        <input
          className="form-control mb-3"
          name="username"
          placeholder="Admin Username"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button
          className="btn btn-primary w-100"
          onClick={handleLogin}
        >
          Login
        </button>

      </div>
    </div>
  );
}