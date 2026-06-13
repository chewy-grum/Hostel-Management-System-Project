import React, {
  useEffect,
  useState,
} from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import axios from "axios";

import {
  FaUsers,
  FaUserShield,
  FaTriangleExclamation,
  FaBed,
  FaUserGear,
  FaClipboardCheck,
  FaArrowTrendUp,
} from "react-icons/fa6";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";

import AdminFooter from "./AdminFooter";

export default function AdminDashboard() {

  const navigate = useNavigate();

  const [stats, setStats] =
    useState({
      students: 0,
      wardens: 0,
      complaints: 0,
      rooms: 0,
      complaintData: [],
      roomData: [],
      attendanceData: [],
    });

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats =
    async () => {

      try {

        const res = await axios.get(
          "http://localhost:5000/api/admin/dashboard"
        );

        setStats({
          students: res.data.students || 0,
          wardens: res.data.wardens || 0,
          complaints: res.data.complaints || 0,
          rooms: res.data.rooms || 0,
          complaintData:
            res.data.complaintData || [],
          roomData:
            res.data.roomData || [],
          attendanceData:
            res.data.attendanceData || [],
        });

      } catch (error) {
        console.log(error);
      }
    };

  // LOGOUT FUNCTION

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("role");

    navigate("/admin-login");
  };

  const cards = [
    {
      title: "Manage Users",
      desc: "Students & Wardens",
      icon: <FaUserGear size={35} />,
      link: "/manage-users",
      color: "#4f46e5",
    },

    {
      title: "Rooms",
      desc: "Room allocation system",
      icon: <FaBed size={35} />,
      link: "/manage-rooms",
      color: "#f59e0b",
    },

    {
      title: "Complaints",
      desc: "Resolve hostel issues",
      icon:
        <FaTriangleExclamation size={35} />,
      link: "/admin-complaints",
      color: "#ef4444",
    },

    {
      title: "Attendance",
      desc: "Monitor attendance",
      icon:
        <FaClipboardCheck size={35} />,
      link: "/admin-attendance",
      color: "#10b981",
    },

  ];


  const COLORS = [
    "#10b981",
    "#ef4444",
  ];

  return (

    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right, #eef2ff, #dbeafe)",
        fontFamily: "Arial, sans-serif",
      }}
    >

      {/* HERO SECTION */}

      <div
        className="text-white position-relative overflow-hidden"
        style={{
          background:
            "linear-gradient(to right, #4338ca, #6366f1)",
          padding: "70px 20px",
        }}
      >

        <div className="container position-relative">

          <div className="row align-items-center">

            <div className="col-lg-8">

              <h1
                className="fw-bold mb-3"
                style={{
                  fontSize: "3rem",
                }}
              >
                Hostel Admin Dashboard
              </h1>

              <p
                className="lead mb-4"
                style={{
                  maxWidth: "700px",
                }}
              >
                Manage students, wardens,
                complaints, attendance,
                and hostel operations
                from one professional dashboard.
              </p>

              {/* BUTTONS */}

              <div className="d-flex gap-3 flex-wrap">

                <Link to="/system-analytics">

                  <button
                    className="btn btn-light fw-bold px-4 py-2 rounded-pill"
                  >
                    <FaArrowTrendUp className="me-2" />
                    System Analytics
                  </button>

                </Link>

                <Link to="/create-warden">

                  <button
                    className="btn fw-bold px-4 py-2 rounded-pill"
                    style={{
                      background: "#10b981",
                      color: "white",
                    }}
                  >
                    <FaUserShield className="me-2" />
                    Create Warden
                  </button>

                </Link>

                <button
                  onClick={handleLogout}
                  className="btn btn-danger fw-bold px-4 py-2 rounded-pill"
                >
                  Logout
                </button>

              </div>

            </div>

            <div className="col-lg-4 text-center">

              <img
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                alt="Admin"
                style={{
                  width: "220px",
                }}
              />

            </div>
          </div>
        </div>
      </div>

      <div className="container py-5">

        {/* STATS */}

        <div className="row g-4 mb-5">

          {/* Students */}

          <div className="col-md-3">

            <div className="card stat-card border-0 shadow-lg">

              <div className="card-body text-center">

                <div
                  className="icon-circle mx-auto mb-3"
                  style={{
                    background:
                      "rgba(79,70,229,0.15)",
                    color: "#4f46e5",
                  }}
                >
                  <FaUsers size={28} />
                </div>

                <h6 className="text-muted">
                  Total Students
                </h6>

                <h2 className="fw-bold text-primary">
                  {stats.students}
                </h2>

              </div>
            </div>
          </div>

          {/* Wardens */}

          <div className="col-md-3">

            <div className="card stat-card border-0 shadow-lg">

              <div className="card-body text-center">

                <div
                  className="icon-circle mx-auto mb-3"
                  style={{
                    background:
                      "rgba(16,185,129,0.15)",
                    color: "#10b981",
                  }}
                >
                  <FaUserShield size={28} />
                </div>

                <h6 className="text-muted">
                  Total Wardens
                </h6>

                <h2 className="fw-bold text-success">
                  {stats.wardens}
                </h2>

              </div>
            </div>
          </div>

          {/* Complaints */}

          <div className="col-md-3">

            <div className="card stat-card border-0 shadow-lg">

              <div className="card-body text-center">

                <div
                  className="icon-circle mx-auto mb-3"
                  style={{
                    background:
                      "rgba(239,68,68,0.15)",
                    color: "#ef4444",
                  }}
                >
                  <FaTriangleExclamation
                    size={28}
                  />
                </div>

                <h6 className="text-muted">
                  Complaints
                </h6>

                <h2 className="fw-bold text-danger">
                  {stats.complaints}
                </h2>

              </div>
            </div>
          </div>

          {/* Rooms */}

          <div className="col-md-3">

            <div className="card stat-card border-0 shadow-lg">

              <div className="card-body text-center">

                <div
                  className="icon-circle mx-auto mb-3"
                  style={{
                    background:
                      "rgba(245,158,11,0.15)",
                    color: "#f59e0b",
                  }}
                >
                  <FaBed size={28} />
                </div>

                <h6 className="text-muted">
                  Rooms
                </h6>

                <h2 className="fw-bold text-warning">
                  {stats.rooms}
                </h2>

              </div>
            </div>
          </div>
        </div>

        {/* QUICK ACTIONS */}

        <div className="mb-4">

          <h2 className="fw-bold text-primary">
            Quick Actions
          </h2>

          <p className="text-muted">
            Access hostel management modules
          </p>

        </div>

        <div className="row g-4">

          {cards.map((card, index) => (

            <div
              className="col-md-6 col-lg-3"
              key={index}
            >

              <Link
                to={card.link}
                className="text-decoration-none"
              >

                <div className="card dashboard-card border-0 shadow-lg h-100">

                  <div className="card-body p-4 text-center">

                    <div
                      className="dashboard-icon mx-auto mb-4"
                      style={{
                        background:
                          `${card.color}15`,
                        color:
                          card.color,
                      }}
                    >
                      {card.icon}
                    </div>

                    <h5
                      className="fw-bold mb-2"
                      style={{
                        color:
                          card.color,
                      }}
                    >
                      {card.title}
                    </h5>

                    <p className="text-muted mb-0">
                      {card.desc}
                    </p>

                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <style>{`

        .dashboard-card {
          border-radius: 22px;
          transition: 0.35s ease;
          overflow: hidden;
        }

        .dashboard-card:hover {
          transform: translateY(-10px);
          box-shadow:
            0 15px 30px rgba(0,0,0,0.15);
        }

        .dashboard-icon {
          width: 75px;
          height: 75px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .icon-circle {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .stat-card {
          border-radius: 22px;
          transition: 0.3s ease;
        }

        .stat-card:hover {
          transform: scale(1.03);
        }

      `}</style>

      <AdminFooter />
    </div>
  );
}