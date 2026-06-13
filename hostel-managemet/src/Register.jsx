import { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

export default function StudentRegistration() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    studentId: "",
    course: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    // NAME
    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    } else if (formData.name.length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    } else if (!/^[A-Za-z\s]+$/.test(formData.name)) {
      newErrors.name = "Name must contain only letters";
    }

    // EMAIL
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    // STUDENT ID
    if (!formData.studentId.trim()) {
      newErrors.studentId = "Student ID is required";
    } else if (!/^\d{4}$/.test(formData.studentId)) {
      newErrors.studentId = "Student ID must be exactly 4 digits";
    }

    // PASSWORD
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    // CONFIRM PASSWORD
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validate()) {
      try {
        const res = await axios.post(
          "http://localhost:5000/api/student/auth/register",
          {
            name: formData.name,
            email: formData.email,
            studentId: formData.studentId,
            course: formData.course,
            password: formData.password,
          }
        );
        toast.success(res.data.message);

        setFormData({
          name: "",
          email: "",
          studentId: "",
          course: "",
          password: "",
          confirmPassword: "",
        });

      } catch (error) {
        console.log(error);
        if (error.response) {
          toast.error(error.response.data.message);
        } else {
          toast.error("Server Error");
        }
      }
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center py-5"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right, #dbeafe, #c7d2fe)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        className="card shadow-lg border-0"
        style={{
          width: "100%",
          maxWidth: "500px",
          borderRadius: "20px",
        }}
      >
        <div className="card-body p-5">

          {/* Heading */}

          <div className="text-center mb-5">

            <h2
              className="fw-bold"
              style={{
                color: "#4f46e5",
              }}
            >
              Student Registration
            </h2>

            <p className="text-muted mb-0">
              Create your hostel account
            </p>

          </div>

          <form onSubmit={handleSubmit}>

            {/* NAME */}

            <div className="mb-4">

              <label className="form-label fw-semibold mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                className="form-control shadow-sm"
                value={formData.name}
                onChange={handleChange}
                style={{
                  borderRadius: "12px",
                  padding: "12px",
                }}
              />

              {errors.name && (
                <small className="text-danger">
                  {errors.name}
                </small>
              )}

            </div>

            {/* EMAIL */}

            <div className="mb-4">

              <label className="form-label fw-semibold mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="form-control shadow-sm"
                value={formData.email}
                onChange={handleChange}
                style={{
                  borderRadius: "12px",
                  padding: "12px",
                }}
              />

              {errors.email && (
                <small className="text-danger">
                  {errors.email}
                </small>
              )}

            </div>

            {/* STUDENT ID */}

            <div className="mb-4">

              <label className="form-label fw-semibold mb-2">
                Student ID
              </label>

              <input
                type="text"
                name="studentId"
                placeholder="Enter your student ID"
                className="form-control shadow-sm"
                value={formData.studentId}
                onChange={handleChange}
                style={{
                  borderRadius: "12px",
                  padding: "12px",
                }}
              />

              {errors.studentId && (
                <small className="text-danger">
                  {errors.studentId}
                </small>
              )}

            </div>

            <div className="mb-3">
              <label className="fw-bold form-label">
                Course
              </label>

              <select
                name="course"
                value={formData.course}
                onChange={handleChange}
                className="form-control"
                required
              >
                <option value="">
                  Select Course
                </option>

                <option value="BCA">
                  BCA
                </option>

                <option value="B.Tech">
                  B.Tech
                </option>

                <option value="MCA">
                  MCA
                </option>

                <option value="MBA">
                  MBA
                </option>

                <option value="BBA">
                  BBA
                </option>

                <option value="B.Com">
                  B.Com
                </option>
              </select>
            </div>

            {/* PASSWORD */}

            <div className="mb-4">

              <label className="form-label fw-semibold mb-2">
                Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="Enter password"
                className="form-control shadow-sm"
                value={formData.password}
                onChange={handleChange}
                style={{
                  borderRadius: "12px",
                  padding: "12px",
                }}
              />

              {errors.password && (
                <small className="text-danger">
                  {errors.password}
                </small>
              )}

            </div>

            {/* CONFIRM PASSWORD */}

            <div className="mb-5">

              <label className="form-label fw-semibold mb-2">
                Confirm Password
              </label>

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                className="form-control shadow-sm"
                value={formData.confirmPassword}
                onChange={handleChange}
                style={{
                  borderRadius: "12px",
                  padding: "12px",
                }}
              />

              {errors.confirmPassword && (
                <small className="text-danger">
                  {errors.confirmPassword}
                </small>
              )}

            </div>

            {/* BUTTON */}

            <button
              type="submit"
              className="btn w-100 shadow"
              style={{
                background: "#4f46e5",
                color: "white",
                borderRadius: "12px",
                padding: "12px",
                fontWeight: "bold",
              }}
            >
              Register
            </button>

          </form>

          <p className="text-center mt-4 mb-0 text-muted">

            Already have an account?{" "}

            <Link
              to="/login"
              className="text-decoration-none fw-semibold"
              style={{
                color: "#4f46e5",
              }}
            >
              Login Here
            </Link>

          </p>

        </div>
      </div>
    </div>
  );
}