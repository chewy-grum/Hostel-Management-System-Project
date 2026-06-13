import React, {
  useState,
} from "react";

import axios from "axios";

import { Link } from "react-router-dom";

import { toast } from "react-toastify";

import "bootstrap/dist/css/bootstrap.min.css";

import "bootstrap/dist/js/bootstrap.bundle.min.js";

import "@fortawesome/fontawesome-free/css/all.min.css";

export default function ViewAttendance() {

  const [pastAttendance,
    setPastAttendance] =
    useState([]);

  const [selectedDate,
    setSelectedDate] =
    useState("");

  const [loading,
    setLoading] =
    useState(false);

  // FETCH ATTENDANCE
  const fetchPastAttendance =
    async (date) => {

      if (!date) {

        toast.error(
          "Please select a date"
        );

        return;
      }

      try {

        setLoading(true);

        const res =
          await axios.get(
            `http://localhost:5000/api/warden/attendance/${date}`
          );

        setPastAttendance(
          res.data
        );

      }

      catch (error) {

        console.log(error);

        toast.error(
          "Failed to fetch attendance records"
        );
      }

      finally {

        setLoading(false);
      }
    };

  return (

    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right,#f0f7ff,#eef2ff)",
        display: "flex",
        fontFamily:
          "Arial, sans-serif",
      }}
    >

      {/* SIDEBAR */}
      <div
        style={{
          width: "280px",
          background: "#ffffff",
          boxShadow:
            "0 0 20px rgba(0,0,0,0.08)",
          padding: "35px 25px",
        }}
      >

        {/* LOGO */}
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
              className="fa-solid fa-clock-rotate-left"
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
            Attendance
          </h3>

        </div>

        {/* NAVIGATION */}
        <div className="d-flex flex-column gap-3">

          {/* MARK ATTENDANCE */}
          <Link
            to="/attendance"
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

            <i className="fa-solid fa-user-check me-2"></i>

            Mark Attendance

          </Link>

          {/* VIEW ATTENDANCE */}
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

            <i className="fa-solid fa-clock-rotate-left me-2"></i>

            View Attendance

          </button>

          {/* DASHBOARD */}
          <Link
            to="/warden-dashboard"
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

      {/* MAIN CONTENT */}
      <div className="flex-grow-1 p-5">

        {/* HEADER */}
        <div className="mb-5">

          <h1
            className="fw-bold"
            style={{
              color: "#312e81",
            }}
          >
            Attendance Records
          </h1>

          <p
            style={{
              color: "#64748b",
              fontSize: "18px",
            }}
          >
            View previous hostel attendance records by date
          </p>

        </div>

        {/* SEARCH CARD */}
        <div
          className="card border-0 shadow-lg mb-5"
          style={{
            borderRadius: "25px",
            overflow: "hidden",
          }}
        >

          <div
            className="p-4"
            style={{
              background:
                "linear-gradient(to right,#4338ca,#6366f1)",
              color: "white",
            }}
          >

            <h3 className="mb-0 fw-bold">
              Search Attendance
            </h3>

          </div>

          <div className="card-body p-4">

            <div className="row align-items-end g-4">

              <div className="col-md-5">

                <label className="form-label fw-bold mb-2">
                  Select Date
                </label>

                <input
                  type="date"
                  className="form-control"
                  value={selectedDate}
                  onChange={(e) =>
                    setSelectedDate(
                      e.target.value
                    )
                  }
                  style={{
                    borderRadius: "14px",
                    padding: "12px",
                    border:
                      "1px solid #cbd5e1",
                  }}
                />

              </div>

              <div className="col-md-3">

                <button
                  className="btn w-100 text-white fw-bold"
                  onClick={() =>
                    fetchPastAttendance(
                      selectedDate
                    )
                  }
                  style={{
                    background:
                      "linear-gradient(to right,#4338ca,#6366f1)",
                    borderRadius: "14px",
                    padding: "12px",
                    border: "none",
                  }}
                >

                  <i className="fa-solid fa-magnifying-glass me-2"></i>

                  View Records

                </button>

              </div>

            </div>

          </div>

        </div>

        {/* RECORDS */}
        <div
          className="card border-0 shadow-lg"
          style={{
            borderRadius: "25px",
            overflow: "hidden",
          }}
        >

          <div
            className="p-4"
            style={{
              background:
                "linear-gradient(to right,#0284c7,#2563eb)",
              color: "white",
            }}
          >

            <h3 className="mb-0 fw-bold">
              Attendance Records
            </h3>

          </div>

          <div className="card-body p-4">

            {loading ? (

              <div className="text-center py-5">

                <div
                  className="spinner-border text-primary"
                ></div>

              </div>

            ) : pastAttendance.length > 0 ? (

              <div className="table-responsive">

                <table className="table table-hover align-middle">

                  <thead
                    style={{
                      background: "#eef2ff",
                    }}
                  >

                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Room</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>

                  </thead>

                  <tbody>

                    {pastAttendance.map(
                      (student) => (

                        <tr
                          key={student.student_id}
                        >

                          <td
                            className="fw-bold"
                            style={{
                              color: "#4338ca",
                            }}
                          >
                            #{student.student_id}
                          </td>

                          <td className="fw-semibold">
                            {student.student_name}
                          </td>

                          <td>

                            <span
                              className="badge px-3 py-2"
                              style={{
                                background: "#dbeafe",
                                color: "#1d4ed8",
                                borderRadius: "10px",
                              }}
                            >
                              {student.room_no}
                            </span>

                          </td>

                          <td>

                            <span
                              className="badge px-3 py-2"
                              style={{
                                background:
                                  student.status ===
                                  "Present"
                                    ? "#dcfce7"
                                    : "#fee2e2",

                                color:
                                  student.status ===
                                  "Present"
                                    ? "#15803d"
                                    : "#b91c1c",

                                borderRadius:
                                  "10px",

                                fontSize: "14px",
                              }}
                            >
                              {student.status}
                            </span>

                          </td>

                          <td
                            style={{
                              color: "#64748b",
                            }}
                          >
                            {
                              student.attendance_date
                            }
                          </td>

                        </tr>
                      )
                    )}

                  </tbody>

                </table>

              </div>

            ) : (

              <div
                className="text-center py-5"
              >

                <div
                  style={{
                    width: "100px",
                    height: "100px",
                    background: "#eef2ff",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin:
                      "0 auto 25px auto",
                  }}
                >

                  <i
                    className="fa-regular fa-folder-open"
                    style={{
                      fontSize: "45px",
                      color: "#818cf8",
                    }}
                  ></i>

                </div>

                <h4
                  className="fw-bold"
                  style={{
                    color: "#4338ca",
                  }}
                >
                  No Records Found
                </h4>

                <p
                  style={{
                    color: "#64748b",
                  }}
                >
                  Select a date to view attendance records
                </p>

              </div>

            )}

          </div>

        </div>

      </div>

    </div>
  );
}