import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUsers,
  FaCalendarCheck,
  FaUserCheck,
  FaScrewdriverWrench,
} from "react-icons/fa6";

export default function WardenDashboard() {

  const navigate = useNavigate();

  // SAFE USER PARSE (IMPORTANT FIX)
  let user = null;

  try {
    const userData = localStorage.getItem("user");

    user =
      userData && userData !== "undefined"
        ? JSON.parse(userData)
        : null;

  } catch (err) {
    console.log("User parse error:", err);
    user = null;
  }

  // LOGOUT
  const handleWardenLogout = () => {

    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("warden");
    localStorage.removeItem("wardenToken");

    navigate("/warden-login");

  };

  return (

    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "linear-gradient(to right, #dbeafe, #c7d2fe)",
        fontFamily: "Arial, sans-serif",
      }}
    >

      {/* NAVBAR */}

      <nav className="navbar navbar-expand-lg shadow-sm bg-white">

        <div className="container">

          <a
            className="navbar-brand fw-bold"
            href="#"
            style={{
              color: "#4f46e5",
              fontSize: "24px",
            }}
          >
            <i className="fa-solid fa-building me-2"></i>
            Warden Portal
          </a>

        </div>

      </nav>

      {/* MAIN CONTENT */}

      <div className="flex-grow-1">

        {/* WELCOME SECTION */}

        <div className="container text-center py-5">

          <h1
            className="fw-bold"
            style={{
              color: "#4f46e5",
              fontSize: "45px",
            }}
          >
            Welcome, {user?.name || "Warden"}!
          </h1>

          <p className="text-muted fs-5">
            Manage hostel activities and student records efficiently.
          </p>

        </div>

        {/* DASHBOARD CARDS */}

        <div className="container pb-5">

          <div className="row g-4">

            {/* MONITOR STUDENTS */}

            <div className="col-lg-3 col-md-6">

              <Link
                to="/monitor-students"
                className="text-decoration-none"
              >

                <div
                  className="card border-0 shadow-lg h-100 text-center p-4"
                  style={{ borderRadius: "20px" }}
                >

                  <div
                    className="mx-auto mb-4"
                    style={iconStyle}
                  >
                    <FaUsers />
                  </div>

                  <h4
                    className="fw-bold"
                    style={{ color: "#4f46e5" }}
                  >
                    Monitor Students
                  </h4>

                  <p className="text-muted">
                    View and manage student records and room details.
                  </p>

                </div>

              </Link>

            </div>

            {/* ATTENDANCE */}

            <div className="col-lg-3 col-md-6">

              <Link
                to="/attendance"
                className="text-decoration-none"
              >

                <div
                  className="card border-0 shadow-lg h-100 text-center p-4"
                  style={{ borderRadius: "20px" }}
                >

                  <div
                    className="mx-auto mb-4"
                    style={iconStyle}
                  >
                    <FaCalendarCheck />
                  </div>

                  <h4
                    className="fw-bold"
                    style={{ color: "#4f46e5" }}
                  >
                    Attendance
                  </h4>

                  <p className="text-muted">
                    Track and manage hostel attendance records.
                  </p>

                </div>

              </Link>

            </div>

            {/* VISITOR ENTRY */}

            <div className="col-lg-3 col-md-6">

              <Link
                to="/visitor-entry"
                className="text-decoration-none"
              >

                <div
                  className="card border-0 shadow-lg h-100 text-center p-4"
                  style={{ borderRadius: "20px" }}
                >

                  <div
                    className="mx-auto mb-4"
                    style={iconStyle}
                  >
                    <FaUserCheck />
                  </div>

                  <h4
                    className="fw-bold"
                    style={{ color: "#4f46e5" }}
                  >
                    Visitor Entry
                  </h4>

                  <p className="text-muted">
                    Maintain visitor logs and entry records.
                  </p>

                </div>

              </Link>

            </div>

            {/* COMPLAINT MANAGEMENT */}

            <div className="col-lg-3 col-md-6">

              <Link
                to="/warden-complaints"
                className="text-decoration-none"
              >

                <div
                  className="card border-0 shadow-lg h-100 text-center p-4"
                  style={{ borderRadius: "20px" }}
                >

                  <div
                    className="mx-auto mb-4"
                    style={iconStyle}
                  >
                    <FaScrewdriverWrench />
                  </div>

                  <h4
                    className="fw-bold"
                    style={{ color: "#4f46e5" }}
                  >
                    Complaint Management
                  </h4>

                  <p className="text-muted">
                    Review and resolve student complaints efficiently.
                  </p>

                </div>

              </Link>

            </div>

          </div>

        </div>

      </div>

      {/* FOOTER */}

      <footer
        className="text-center py-3"
        style={{
          background: "#ffffff",
          borderTop: "1px solid #e5e7eb",
          color: "#64748b",
        }}
      >

        <div className="container">

          <p className="mb-1 fw-semibold">
            Hostel Management System
          </p>

          <small>
            © {new Date().getFullYear()} Warden Portal. All Rights Reserved.
          </small>

        </div>

      </footer>

    </div>

  );
}

// ICON STYLE
const iconStyle = {
  width: "90px",
  height: "90px",
  borderRadius: "50%",
  background: "#eef2ff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "35px",
  color: "#4f46e5",
};