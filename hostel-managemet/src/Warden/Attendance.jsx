import React, {
  useState,
  useEffect,
} from "react";

import axios from "axios";

import { Link } from "react-router-dom";

import { toast } from "react-toastify";

import "bootstrap/dist/css/bootstrap.min.css";

import "bootstrap/dist/js/bootstrap.bundle.min.js";

import "@fortawesome/fontawesome-free/css/all.min.css";

export default function Attendance() {

  const [students, setStudents] =
    useState([]);

  useEffect(() => {

    fetchAttendance();

  }, []);

  // FETCH TODAY ATTENDANCE
  const fetchAttendance =
    async () => {

      try {

        const res =
          await axios.get(
            "http://localhost:5000/api/warden/attendance"
          );

        setStudents(

          res.data.map(
            (student) => ({
              ...student,
              status: "Present",
            })
          )
        );

      }

      catch (error) {

        console.log(error);

        toast.error(
          "Failed to fetch attendance"
        );
      }
    };

  // SAVE ATTENDANCE
  const saveAttendance =
    async () => {

      try {

        await axios.post(
          "http://localhost:5000/api/warden/attendance",
          students
        );

        toast.success(
          "Attendance saved successfully"
        );

      }

      catch (error) {

        console.log(error);

        toast.error(
          "Failed to save attendance"
        );
      }
    };

  // HANDLE STATUS CHANGE
  const handleStatusChange =
    (id, value) => {

      const updatedStudents =
        students.map(
          (student) =>

            student.student_id === id

              ? {
                  ...student,
                  status: value,
                }

              : student
        );

      setStudents(
        updatedStudents
      );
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
              className="fa-solid fa-calendar-check"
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

            <i className="fa-solid fa-user-check me-2"></i>

            Mark Attendance

          </button>

          {/* VIEW ATTENDANCE */}
          <Link
            to="/view-attendance"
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

            <i className="fa-solid fa-clock-rotate-left me-2"></i>

            View Attendance

          </Link>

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
            Attendance Management
          </h1>

          <p
            style={{
              color: "#64748b",
              fontSize: "18px",
            }}
          >
            Track and manage hostel student attendance efficiently
          </p>

        </div>

        {/* TODAY ATTENDANCE */}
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
                "linear-gradient(to right,#4338ca,#6366f1)",
              color: "white",
            }}
          >

            <h3 className="mb-0 fw-bold">
              Today's Attendance
            </h3>

          </div>

          <div className="card-body p-4">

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
                  </tr>

                </thead>

                <tbody>

                  {students.map(
                    (student) => (

                      <tr key={student.student_id}>

                        <td
                          className="fw-bold"
                          style={{
                            color: "#4338ca",
                          }}
                        >
                          #{student.student_roll_no}
                        </td>

                        <td className="fw-semibold">
                          {student.name}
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
                            {student.room}
                          </span>

                        </td>

                        <td
                          style={{
                            width: "220px",
                          }}
                        >

                          <select
                            className={`form-select fw-bold ${
                              student.status === "Present"

                                ? "border-success text-success"

                                : "border-danger text-danger"
                            }`}
                            value={student.status}
                            onChange={(e) =>
                              handleStatusChange(
                                student.student_id,
                                e.target.value
                              )
                            }
                            style={{
                              borderRadius: "12px",
                            }}
                          >

                            <option value="Present">
                              Present
                            </option>

                            <option value="Absent">
                              Absent
                            </option>

                          </select>

                        </td>

                      </tr>
                    )
                  )}

                </tbody>

              </table>

            </div>

            <div className="text-end mt-4">

              <button
                onClick={saveAttendance}
                className="btn text-white fw-bold shadow"
                style={{
                  background:
                    "linear-gradient(to right,#4338ca,#6366f1)",
                  borderRadius: "12px",
                  padding: "12px 30px",
                  border: "none",
                }}
              >
                Save Attendance
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}