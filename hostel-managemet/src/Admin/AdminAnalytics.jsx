import React, {
  useEffect,
  useState,
} from "react";
import axios from "axios";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";
import { Link } from "react-router-dom";
import AdminFooter from "./AdminFooter";

export default function AdminAnalytics() {

  const [
    attendanceData,
    setAttendanceData,
  ] = useState([]);

  const [
    complaintData,
    setComplaintData,
  ] = useState([]);

  const [
    roomData,
    setRoomData,
  ] = useState([]);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics =
    async () => {

      try {

        const res =
          await axios.get(
            "http://localhost:5000/api/admin/analytics"
          );

        setAttendanceData(
          res.data.attendanceData
        );

        setComplaintData(
          res.data.complaintData
        );

        setRoomData(
          res.data.roomData
        );

      } catch (error) {
        console.log(error);
      }
    };

  const COLORS = [
    "#10b981",
    "#ef4444",
    "#f59e0b",
    "#3b82f6",
  ];

  const totalPresent = attendanceData.reduce(
    (sum, item) =>
      sum + Number(item.present || 0),
    0
  );

  const totalAbsent = attendanceData.reduce(
    (sum, item) =>
      sum + Number(item.absent || 0),
    0
  );

  const totalRecords =
    totalPresent + totalAbsent;

  const presentPercentage =
    totalRecords > 0
      ? Math.round(
        (totalPresent * 100) / totalRecords
      )
      : 0;

  const absentPercentage =
    totalRecords > 0
      ? Math.round(
        (totalAbsent * 100) / totalRecords
      )
      : 0;

  return (

    <div
      style={{
        background:
          "linear-gradient(to right, #eef2ff, #dbeafe)",
        minHeight: "100vh",
      }}
    >


      {/* HERO */}

      <div
        className="text-white text-center py-5"
        style={{
          background:
            "linear-gradient(to right, #4338ca, #6366f1)",
        }}
      >

        <h1 className="fw-bold">
          System Analytics
        </h1>

        <p className="mb-0">
          Hostel management insights & reports
        </p>

      </div>
      <div className="container-fluid">

        <div className="d-flex justify-content-end pt-4 pe-4">

          <Link
            to="/admin-dashboard"
            className="btn btn-outline-primary rounded-pill px-4"
          >
            <i className="fa-solid fa-arrow-left me-2"></i>
            Dashboard
          </Link>

        </div>

      </div>

      <div className="container py-5">

        <div className="row g-4">

          {/* ATTENDANCE */}

          <div className="col-lg-6">

            <div
              className="shadow-lg rounded-4 p-4 bg-white h-100"
            >

              <h5 className="fw-bold mb-4 text-primary">
                Weekly Attendance
              </h5>

              <ResponsiveContainer
                width="100%"
                height={300}
              >

                <BarChart
                  data={attendanceData}
                >

                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="day" />

                  <YAxis />

                  <Tooltip />

                  <Legend />

                  <Bar
                    dataKey="present"
                    fill="#4f46e5"
                    radius={[8, 8, 0, 0]}
                  />

                  <Bar
                    dataKey="absent"
                    fill="#ef4444"
                    radius={[8, 8, 0, 0]}
                  />

                </BarChart>

              </ResponsiveContainer>

            </div>
          </div>

          {/* COMPLAINT PIE */}

          <div className="col-lg-6">

            <div
              className="shadow-lg rounded-4 p-4 bg-white h-100"
            >

              <h5 className="fw-bold mb-4 text-danger">
                Complaint Status
              </h5>

              <ResponsiveContainer
                width="100%"
                height={300}
              >

                <PieChart>

                  <Pie
                    data={complaintData}
                    dataKey="value"
                    outerRadius={100}
                    label
                  >

                    {complaintData.map(
                      (
                        entry,
                        index
                      ) => (

                        <Cell
                          key={index}
                          fill={
                            COLORS[
                            index %
                            COLORS.length
                            ]
                          }
                        />
                      )
                    )}

                  </Pie>

                  <Tooltip />

                  <Legend />

                </PieChart>

              </ResponsiveContainer>

            </div>
          </div>

          {/* ROOM OCCUPANCY */}

          <div className="col-12">

            <div
              className="shadow-lg rounded-4 p-4 bg-white"
            >

              <h5 className="fw-bold mb-4 text-success">
                Room Occupancy
              </h5>

              <ResponsiveContainer
                width="100%"
                height={320}
              >

                <LineChart
                  data={roomData}
                >

                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="block" />

                  <YAxis />

                  <Tooltip />

                  <Legend />

                  <Line
                    type="monotone"
                    dataKey="occupied"
                    stroke="#4f46e5"
                    strokeWidth={4}
                  />

                </LineChart>

              </ResponsiveContainer>

            </div>
          </div>

          {/* ATTENDANCE SUMMARY */}

          <div className="col-lg-6">

            <div
              className="shadow-lg rounded-4 p-4 bg-white"
            >

              <h5 className="fw-bold mb-4 text-primary">
                Attendance Summary
              </h5>

              <div className="mb-4">

                <div className="d-flex justify-content-between mb-2">
                  <span className="fw-semibold">
                    Present
                  </span>

                  <span className="text-success fw-bold">
                    {presentPercentage}%
                  </span>
                </div>

                <div className="progress rounded-pill">

                  <div
                    className="progress-bar bg-success"
                    style={{
                      width: `${presentPercentage}%`,
                    }}
                  ></div>

                </div>
              </div>

              <div>

                <div className="d-flex justify-content-between mb-2">

                  <span className="fw-semibold">
                    Absent
                  </span>

                  <span className="text-danger fw-bold">
                    {absentPercentage}%
                  </span>

                </div>

                <div className="progress rounded-pill">

                  <div
                    className="progress-bar bg-danger"
                    style={{
                      width: `${absentPercentage}%`,
                    }}
                  ></div>

                </div>
              </div>

            </div>
          </div>

          {/* SYSTEM STATUS */}

          <div className="col-lg-6">

            <div
              className="shadow-lg rounded-4 p-4 bg-white"
            >

              <h5 className="fw-bold mb-4 text-dark">
                System Status
              </h5>

              <ul className="list-group list-group-flush">

                <li className="list-group-item d-flex justify-content-between">

                  Database Status

                  <span className="badge bg-success">
                    Online
                  </span>

                </li>

                <li className="list-group-item d-flex justify-content-between">

                  Complaint System

                  <span className="badge bg-success">
                    Active
                  </span>

                </li>

                <li className="list-group-item d-flex justify-content-between">

                  Attendance Module

                  <span className="badge bg-success">
                    Running
                  </span>

                </li>

                <li className="list-group-item d-flex justify-content-between">

                  Room Allocation

                  <span className="badge bg-warning text-dark">
                    Moderate Load
                  </span>

                </li>

              </ul>

            </div>
          </div>

        </div>
      </div>

      <AdminFooter />
    </div>
  );
}