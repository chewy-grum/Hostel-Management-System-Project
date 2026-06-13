import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import axios from "axios";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

export default function RaiseComplaint() {

  const [formData, setFormData] = useState({
    category: "Electricity Issue",
    title: "",
    description: "",
  });

  const [errors, setErrors] = useState({});

  let user = null;

  try {

    const storedUser =
      localStorage.getItem("user");

    if (
      storedUser &&
      storedUser !== "undefined"
    ) {
      user = JSON.parse(storedUser);
    }

  }

  catch (error) {

    console.log(
      "Invalid user data in localStorage"
    );
  }

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Validation
  const validate = () => {

    let newErrors = {};

    // Title
    if (!formData.title.trim()) {

      newErrors.title =
        "Complaint title is required";
    }

    else if (
      formData.title.length < 5
    ) {

      newErrors.title =
        "Title must be at least 5 characters";
    }

    // Description
    if (!formData.description.trim()) {

      newErrors.description =
        "Description is required";
    }

    else if (
      formData.description.length < 10
    ) {

      newErrors.description =
        "Description must be at least 10 characters";
    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors).length === 0
    );
  };

  // Submit Complaint
  const handleSubmit = async (e) => {

    e.preventDefault();

    if (validate()) {

      if (!user) {

        toast.error(
          "Please login first"
        );

        return;
      }

      try {

        await axios.post(
          "http://localhost:5000/api/student/complaints",
          {
            student_id: user.id,
            category: formData.category,
            title: formData.title,
            description:
              formData.description,
          }
        );

        toast.success(
          "Complaint submitted successfully"
        );

        setFormData({
          category:
            "Electricity Issue",
          title: "",
          description: "",
        });
      }

      catch (error) {

        toast.error(
          "Failed to submit complaint"
        );

        console.log(error);
      }
    }
  };

  return (

    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right,#f0f7ff,#eef2ff)",
        display: "flex",
        fontFamily: "Arial",
      }}
    >

      {/* LEFT SIDEBAR */}
      <div
        style={{
          width: "280px",
          background: "#ffffff",
          boxShadow:
            "0 0 20px rgba(0,0,0,0.08)",
          padding: "35px 25px",
        }}
      >

        {/* Logo */}
        <div className="text-center mb-5">

          <div
            style={{
              width: "80px",
              height: "80px",
              background: "#eef2ff",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "auto",
            }}
          >

            <i
              className="fa-solid fa-triangle-exclamation"
              style={{
                fontSize: "35px",
                color: "#4338ca",
              }}
            ></i>

          </div>

          <h3
            className="fw-bold mt-3"
            style={{
              color: "#4338ca",
            }}
          >
            Complaints
          </h3>

        </div>

        {/* Navigation */}
        <div className="d-flex flex-column gap-3">

          {/* Raise Complaint */}
          <button
            className="btn text-start"
            style={{
              background:
                "linear-gradient(to right,#6366f1,#818cf8)",
              color: "white",
              borderRadius: "14px",
              padding: "14px 18px",
              fontWeight: "600",
              border: "none",
            }}
          >

            <i className="fa-solid fa-pen-to-square me-2"></i>

            Raise Complaint

          </button>

          {/* View Complaints */}
          <Link
            to="/view_complaints"
            className="btn text-start"
            style={{
              background: "#eef2ff",
              color: "#4338ca",
              borderRadius: "14px",
              padding: "14px 18px",
              fontWeight: "600",
              border: "none",
            }}
          >

            <i className="fa-solid fa-list-check me-2"></i>

            View Complaint Status

          </Link>

          {/* Dashboard */}
          <Link
            to="/student_portal"
            className="btn text-start mt-4"
            style={{
              background: "transparent",
              color: "#4338ca",
              borderRadius: "14px",
              padding: "14px 18px",
              fontWeight: "600",
              border:
                "2px solid #c7d2fe",
            }}
          >

            <i className="fa-solid fa-arrow-left me-2"></i>

            Back to Dashboard

          </Link>

        </div>
      </div>

      {/* RIGHT CONTENT */}
      <div
        className="flex-grow-1 d-flex justify-content-center align-items-center p-4"
      >

        <div
          className="card border-0 shadow-lg"
          style={{
            width: "650px",
            borderRadius: "25px",
            background: "#ffffff",
            padding: "40px",
          }}
        >

          {/* Header */}
          <div className="text-center mb-4">

            <div
              style={{
                width: "90px",
                height: "90px",
                background: "#eef2ff",
                borderRadius: "50%",
                display: "inline-flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >

              <i
                className="fa-solid fa-file-circle-exclamation"
                style={{
                  fontSize: "40px",
                  color: "#4f46e5",
                }}
              ></i>

            </div>

            <h2
              className="fw-bold mt-3"
              style={{
                color: "#4338ca",
              }}
            >
              Raise Complaint
            </h2>

            <p className="text-muted">
              Submit your hostel issues easily
            </p>

          </div>

          <form onSubmit={handleSubmit}>

            {/* Category */}
            <div className="mb-4">

              <label className="fw-semibold mb-2">
                Complaint Category
              </label>

              <select
                name="category"
                className="form-select rounded-4"
                value={formData.category}
                onChange={handleChange}
                style={{
                  padding: "12px",
                }}
              >

                <option>
                  Electricity Issue
                </option>

                <option>
                  Water Supply
                </option>

                <option>
                  Room Cleaning
                </option>

                <option>
                  Furniture Damage
                </option>

                <option>
                  WiFi Issue
                </option>

                <option>
                  Other
                </option>

              </select>

            </div>

            {/* Title */}
            <div className="mb-4">

              <label className="fw-semibold mb-2">
                Complaint Title
              </label>

              <input
                type="text"
                name="title"
                className="form-control rounded-4"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter complaint title"
                style={{
                  padding: "12px",
                }}
              />

              {errors.title && (

                <small className="text-danger">

                  {errors.title}

                </small>
              )}

            </div>

            {/* Description */}
            <div className="mb-4">

              <label className="fw-semibold mb-2">
                Complaint Description
              </label>

              <textarea
                rows="5"
                name="description"
                className="form-control rounded-4"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your issue in detail..."
                style={{
                  padding: "15px",
                  resize: "none",
                }}
              />

              {errors.description && (

                <small className="text-danger">

                  {errors.description}

                </small>
              )}

            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn w-100 py-3 rounded-pill"
              style={{
                background:
                  "linear-gradient(to right,#6366f1,#818cf8)",
                color: "white",
                border: "none",
                fontWeight: "600",
                fontSize: "17px",
              }}
            >

              Submit Complaint

            </button>

          </form>
        </div>
      </div>
    </div>
  );
}