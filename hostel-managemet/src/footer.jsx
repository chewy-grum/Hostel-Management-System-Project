import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {

  const role = localStorage.getItem("role");

  const services = {
    student: [
      { name: "Room Details", path: "/room_details" },
      { name: "Pay Fees", path: "/pay_fees" },
      { name: "Raise Complaint", path: "/raise_complaints" },
      { name: "View Notices", path: "/view_notice" },
    ],

    warden: [
      { name: "Attendance", path: "/attendance" },
      { name: "Visitors", path: "/visitor-entry" },
      { name: "Complaints", path: "/warden-complaints" },
      { name: "Monitor Students", path: "/monitor-students" },
    ],

    admin: [
      { name: "Manage Rooms", path: "/manage-rooms" },
      { name: "Manage Users", path: "/manage-users" },
      { name: "Attendance", path: "/admin-attendance" },
      { name: "Analytics", path: "/system-analytics" },
    ],
  };


  return (
    <>
      <style>
        {`
          .footer-link {
            text-decoration: none;
            color: #6c757d;
            transition: all 0.3s ease;
          }

          .footer-link:hover {
            color: #0d6efd;
            padding-left: 6px;
          }

          .social-icon {
            transition: all 0.3s ease;
          }

          .social-icon:hover {
            color: #0d6efd !important;
            transform: translateY(-5px);
          }
        `}
      </style>

      <footer className="mt-5 py-5 bg-white shadow-lg">
        <div className="container-fluid px-5">

          <div className="row gy-4">

            {/* Logo + About */}
            <div className="col-lg-4 col-md-6">
              <h3 className="fw-bold text-primary mb-4">
                <i className="fa-solid fa-building me-2"></i>
                Hostel Management
              </h3>

              <p className="text-muted fs-6">
                A centralized hostel management platform for students and wardens.
              </p>

              <div className="mt-4">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary fs-4 me-3 social-icon d-inline-block"
                >
                  <i className="fa-brands fa-facebook"></i>
                </a>

                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary fs-4 me-3 social-icon d-inline-block"
                >
                  <i className="fa-brands fa-instagram"></i>
                </a>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary fs-4 me-3 social-icon d-inline-block"
                >
                  <i className="fa-brands fa-linkedin"></i>
                </a>

                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary fs-4 social-icon d-inline-block"
                >
                  <i className="fa-brands fa-twitter"></i>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-lg-3 col-md-6">
              <h5 className="fw-bold text-primary mb-4">
                Quick Links
              </h5>

              <ul className="list-unstyled">

                <li className="mb-2">
                  <Link to="/" className="footer-link">
                    Home
                  </Link>
                </li>

                <li className="mb-2">
                  <Link to="/about" className="footer-link">
                    About
                  </Link>
                </li>

                {role === "student" && (
                  <li className="mb-2">
                    <Link
                      to="/student_portal"
                      className="footer-link"
                    >
                      Student Dashboard
                    </Link>
                  </li>
                )}

                {role === "warden" && (
                  <li className="mb-2">
                    <Link
                      to="/warden-dashboard"
                      className="footer-link"
                    >
                      Warden Dashboard
                    </Link>
                  </li>
                )}

                {role === "admin" && (
                  <li className="mb-2">
                    <Link
                      to="/admin-dashboard"
                      className="footer-link"
                    >
                      Admin Dashboard
                    </Link>
                  </li>
                )}

                {!role && (
                  <>
                    <li className="mb-2">
                      <Link to="/login" className="footer-link">
                        Student Portal
                      </Link>
                    </li>

                    <li className="mb-2">
                      <Link
                        to="/warden-login"
                        className="footer-link"
                      >
                        Warden Portal
                      </Link>
                    </li>
                  </>
                )}

              </ul>
            </div>


            {/* Services */}
            <div className="col-lg-3 col-md-6">
              <h5 className="fw-bold text-primary mb-4">
                Services
              </h5>

              <ul className="list-unstyled">

                {role && services[role] ? (
                  services[role].map((service, index) => (
                    <li className="mb-2" key={index}>
                      <Link
                        to={service.path}
                        className="footer-link"
                      >
                        {service.name}
                      </Link>
                    </li>
                  ))
                ) : (
                  <>
                    <li className="text-muted mb-2">
                      Room Allocation
                    </li>

                    <li className="text-muted mb-2">
                      Fee Payment
                    </li>

                    <li className="text-muted mb-2">
                      Complaints
                    </li>

                    <li className="text-muted">
                      Notices
                    </li>
                  </>
                )}

              </ul>
            </div>

            {/* Contact */}
            <div className="col-lg-2 col-md-6">
              <h5 className="fw-bold text-primary mb-4">
                Contact
              </h5>

              <p className="text-muted">
                hostelmanagement@gmail.com
              </p>

              <p className="text-muted">
                +91 9876543210
              </p>
            </div>

          </div>

          <hr className="my-4" />

          <p className="text-center text-muted mb-0">
            © 2026 Hostel Management System
          </p>

        </div>
      </footer>
    </>
  );
}