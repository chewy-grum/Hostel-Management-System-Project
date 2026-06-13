import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import axios from "axios";
import { Link } from "react-router-dom";

// TOASTIFY
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function PayHostelFees() {

  const [formData, setFormData] = useState({
    name: "",
    studentId: "",
    roomType: "",
    paymentMethod: "",
  });

  const [feeAmount, setFeeAmount] = useState("");
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {

    let { name, value } = e.target;

    // Auto Capitalize Name
    if (name === "name") {

      value = value
        .toLowerCase()
        .replace(/\b\w/g, (char) =>
          char.toUpperCase()
        );
    }

    setFormData({
      ...formData,
      [name]: value,
    });

    if (name === "roomType") {

      if (value === "Single Room") {
        setFeeAmount("₹ 60,000 / year");
      }

      else if (value === "Double Sharing") {
        setFeeAmount("₹ 45,000 / year");
      }

      else if (value === "Triple Sharing") {
        setFeeAmount("₹ 35,000 / year");
      }

      else {
        setFeeAmount("");
      }
    }
  };

  // Validation
  const validate = () => {

    let newErrors = {};

    // Name
    if (!formData.name.trim()) {
      newErrors.name = "Student name is required";
    }

    else if (formData.name.length < 3) {
      newErrors.name =
        "Name must be at least 3 characters";
    }

    else if (!/^[A-Za-z\s]+$/.test(formData.name)) {
      newErrors.name =
        "Name should contain only letters";
    }

    // Student ID
    if (!formData.studentId.trim()) {
      newErrors.studentId =
        "Student ID is required";
    }

    else if (!/^\d{4}$/.test(formData.studentId)) {
      newErrors.studentId =
        "Student ID must be exactly 4 digits";
    }

    // Room Type
    if (!formData.roomType) {
      newErrors.roomType =
        "Please select room type";
    }

    // Payment Method
    if (!formData.paymentMethod) {
      newErrors.paymentMethod =
        "Please select payment method";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit + Backend API
  const handleSubmit = async (e) => {

    e.preventDefault();

    if (validate()) {

      try {

        const token =
          localStorage.getItem("token");

        const res = await axios.post(
          "http://localhost:5000/api/student/fees",
          {
            name: formData.name,
            studentId: formData.studentId,
            roomType: formData.roomType,
            paymentMethod:
              formData.paymentMethod,
            feeAmount,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );


        // SUCCESS TOAST
        toast.success(
          `${res.data.message}\nRoom Allocated: ${res.data.roomAllocated}`
        );

        // Reset Form
        setFormData({
          name: "",
          studentId: "",
          roomType: "",
          paymentMethod: "",
        });

        setFeeAmount("");
        setErrors({});
      }

      catch (error) {

        console.log(error);

        // ERROR TOAST
        toast.error(
          error.response?.data?.message ||
          "Payment Failed"
        );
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
        justifyContent: "center",
        alignItems: "center",
        padding: "30px",
      }}
    >


      {/* TOAST CONTAINER */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
      />
      <div
        style={{
          position: "absolute",
          top: "90px",
          right: "30px",
          zIndex: 10,
        }}
      >
        <Link
          to="/student_portal"
          className="btn"
          style={{
            background: "transparent",
            borderRadius: "50px",
            padding: "10px 22px",
            border: "2px solid #4338ca",
            color: "#4338ca",
            fontWeight: "600",
            transition: "0.3s ease",
            backdropFilter: "blur(5px)",
          }}
          onMouseOver={(e) => {
            e.target.style.background = "#4338ca";
            e.target.style.color = "white";
          }}
          onMouseOut={(e) => {
            e.target.style.background = "transparent";
            e.target.style.color = "#4338ca";
          }}
        >
          <i className="fa-solid fa-arrow-left me-2"></i>
          Dashboard
        </Link>
      </div>

      <div
        className="card border-0 shadow-lg"
        style={{
          width: "500px",
          borderRadius: "25px",
          background: "#ffffff",
          padding: "30px",
        }}
      >


        {/* Header */}
        <div className="text-center mb-4">

          <div
            style={{
              width: "80px",
              height: "80px",
              background: "#eef2ff",
              borderRadius: "50%",
              display: "inline-flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >

            <i
              className="fas fa-money-check-alt"
              style={{
                fontSize: "35px",
                color: "#4f46e5",
              }}
            ></i>

          </div>

          <h2
            className="fw-bold mt-3"
            style={{ color: "#4338ca" }}
          >
            Hostel Fee Payment
          </h2>

          <p className="text-muted">
            Complete your payment securely
          </p>

        </div>

        <form onSubmit={handleSubmit}>

          {/* Name */}
          <div className="mb-3">

            <label className="fw-semibold mb-2">
              Student Name
            </label>

            <input
              type="text"
              name="name"
              className="form-control rounded-pill"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter name"
            />

            {errors.name && (
              <small className="text-danger">
                {errors.name}
              </small>
            )}

          </div>

          {/* Student ID */}
          <div className="mb-3">

            <label className="fw-semibold mb-2">
              Student ID
            </label>

            <input
              type="text"
              name="studentId"
              className="form-control rounded-pill"
              value={formData.studentId}
              onChange={(e) => {
                const numbersOnly =
                  e.target.value.replace(/\D/g, "");

                setFormData({
                  ...formData,
                  studentId: numbersOnly,
                });
              }}
              placeholder="Enter ID"
            />

            {errors.studentId && (
              <small className="text-danger">
                {errors.studentId}
              </small>
            )}

          </div>


          {/* Room Type */}
          <div className="mb-3">

            <label className="fw-semibold mb-2">
              Room Type
            </label>

            <select
              name="roomType"
              className="form-select rounded-pill"
              value={formData.roomType}
              onChange={handleChange}
            >

              <option value="">
                Select Room
              </option>

              <option value="Single Room">
                Single Room
              </option>

              <option value="Double Sharing">
                Double Sharing
              </option>

              <option value="Triple Sharing">
                Triple Sharing
              </option>

            </select>

            {errors.roomType && (
              <small className="text-danger">
                {errors.roomType}
              </small>
            )}

          </div>

          {/* Fee Amount */}
          <div className="mb-3">

            <label className="fw-semibold mb-2">
              Fee Amount
            </label>

            <div
              className="p-3 rounded text-center"
              style={{
                background: "#eef2ff",
                color: "#4338ca",
                fontWeight: "bold",
              }}
            >
              {feeAmount || "Select room type"}
            </div>

          </div>

          {/* Payment Method */}
          <div className="mb-4">

            <label className="fw-semibold mb-2">
              Payment Method
            </label>

            <select
              name="paymentMethod"
              className="form-select rounded-pill"
              value={formData.paymentMethod}
              onChange={handleChange}
            >

              <option value="">
                Select Payment Method
              </option>

              <option value="UPI">
                UPI
              </option>

              <option value="Card">
                Card
              </option>

              <option value="NetBanking">
                Net Banking
              </option>

            </select>

            {errors.paymentMethod && (
              <small className="text-danger">
                {errors.paymentMethod}
              </small>
            )}

          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn w-100 rounded-pill py-2"
            style={{
              background:
                "linear-gradient(to right,#6366f1,#818cf8)",
              color: "white",
              border: "none",
              fontWeight: "bold",
            }}
          >
            Proceed to Pay
          </button>

        </form>
      </div>
    </div>
  );
}