import React from "react";
import { Link, useNavigate } from "react-router-dom";

function NavBar() {
  const navigate = useNavigate();

  // SAFE PARSE (OUTSIDE RENDER LOGIC)
  const userData = localStorage.getItem("user");

  let user = null;

  try {
    user =
      userData && userData !== "undefined"
        ? JSON.parse(userData)
        : null;
  } catch (error) {
    console.log("User parse error:", error);
    user = null;
  }

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    localStorage.removeItem("token");

    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg shadow-sm bg-white">
      <div className="container">

        {/* BRAND */}
        <Link className="navbar-brand fw-bold text-primary" to="/">
          <i className="fa-solid fa-building me-2"></i>
          Hostel Management
        </Link>

        {/* TOGGLER */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAV */}
        <div className="collapse navbar-collapse" id="navbarNavDropdown">
          <ul className="navbar-nav ms-auto align-items-center">

            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/about">
                About Us
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/contact">
                Contact Us
              </Link>
            </li>

            {/* LOGIN */}
            {!user && (
              <li className="nav-item dropdown">
                <button
                  className="nav-link dropdown-toggle fw-semibold border-0 bg-transparent"
                  type="button"
                  data-bs-toggle="dropdown"
                >
                  Login
                </button>

                <ul className="dropdown-menu shadow border-0">
                  <li>
                    <Link className="dropdown-item" to="/login">
                      Student Login
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/warden-login">
                      Warden Login
                    </Link>
                  </li>
                </ul>
              </li>
            )}

            {/* PROFILE */}
            {user && (
              <li className="nav-item dropdown ms-2">

                <button
                  className="nav-link dropdown-toggle fw-semibold d-flex align-items-center border-0 bg-transparent px-3 py-2 rounded-pill shadow-sm"
                  type="button"
                  data-bs-toggle="dropdown"
                  style={{
                    background: "rgba(13,110,253,0.08)",
                  }}
                >

                  {/* ICON */}
                  <div
                    className="d-flex justify-content-center align-items-center me-2"
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "50%",
                      background:
                        "linear-gradient(135deg, #0d6efd, #4dabff)",
                      color: "#fff",
                      fontSize: "18px",
                    }}
                  >
                    <i className="fa-solid fa-user"></i>
                  </div>

                  {/* NAME */}
                  <span style={{ color: "#0d6efd", fontWeight: "600" }}>
                    {user?.name || "User"}
                  </span>

                </button>

                {/* DROPDOWN */}
                <ul
                  className="dropdown-menu dropdown-menu-end border-0 shadow-lg p-0 overflow-hidden"
                  style={{
                    width: "280px",
                    borderRadius: "18px",
                  }}
                >

                  {/* HEADER */}
                  <li
                    className="text-center text-white p-4"
                    style={{
                      background:
                        "linear-gradient(135deg, #0d6efd, #4dabff)",
                    }}
                  >

                    <div
                      className="mx-auto mb-3 d-flex align-items-center justify-content-center"
                      style={{
                        width: "70px",
                        height: "70px",
                        borderRadius: "50%",
                        background: "#fff",
                        color: "#0d6efd",
                        fontSize: "30px",
                        fontWeight: "bold",
                      }}
                    >
                      {user?.name?.charAt(0)?.toUpperCase() || "U"}
                    </div>

                    <h5 className="mb-1 fw-bold">
                      {user?.name || "User"}
                    </h5>

                    <small>
                      {user?.role === "warden" ? "Warden" : "Student"}
                    </small>

                  </li>

                  {/* BODY */}
                  <li className="p-3">

                    <div className="mb-3">
                      <p className="mb-1 text-muted small">
                        Email Address
                      </p>
                      <div className="fw-semibold">
                        {user?.email || "Not Available"}
                      </div>
                    </div>

                    <div className="mb-3">
                      <p className="mb-1 text-muted small">
                        Role
                      </p>

                      <span className="fw-semibold"> 
                        {user?.role === "warden" ? "Warden" : "Student"}
                      </span>
                    </div>

                    {/* LOGOUT */}
                    <button
                      onClick={handleLogout}
                      className="btn btn-danger w-100 rounded-pill fw-semibold"
                    >
                      <i className="fa-solid fa-right-from-bracket me-2"></i>
                      Logout
                    </button>

                  </li>

                </ul>

              </li>
            )}

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;