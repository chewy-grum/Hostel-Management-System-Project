import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  FaClipboardCheck,
  FaUsers,
} from "react-icons/fa6";

export default function AdminAttendance() {

  const [attendanceData, setAttendanceData] =
    useState([]);

  const [totalStudents,
    setTotalStudents] =
    useState(0);

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/admin/attendance"
      );

      setAttendanceData(
        res.data.attendance
      );

      setTotalStudents(
        res.data.totalStudents
      );
    } catch (error) {
      console.log(error);
    }
  };

  // AVERAGE ATTENDANCE
  const averageAttendance =
    attendanceData.length > 0
      ? Math.floor(
        attendanceData.reduce(
          (sum, student) =>
            sum +
            Number(student.attendance_percentage || 0),
          0
        ) / attendanceData.length
      )
      : 0;

  return (

    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right, #dbeafe, #c7d2fe)",
        padding: "40px",
      }}
    >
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


      <div className="container">

        {/* HEADER */}

        <div className="text-center mb-5">

          <FaClipboardCheck
            size={50}
            className="text-primary mb-3"
          />

          <h1 className="fw-bold text-primary">
            Attendance Dashboard
          </h1>

          <p className="text-muted">
            Monitor hostel attendance records
          </p>

        </div>

        {/* STATS */}

        <div className="row mb-4">

          <div className="col-md-6 mb-3">

            <div className="card border-0 shadow rounded-4 p-4 text-center">

              <FaUsers
                size={35}
                className="text-primary mb-2"
              />

              <h5>Total Students</h5>

              <h2 className="fw-bold">
                {totalStudents}
              </h2>

            </div>
          </div>

          <div className="col-md-6 mb-3">

            <div className="card border-0 shadow rounded-4 p-4 text-center">

              <FaClipboardCheck
                size={35}
                className="text-success mb-2"
              />

              <h5>Average Attendance</h5>

              <h2 className="fw-bold">
                {averageAttendance}%
              </h2>

            </div>
          </div>
        </div>

        {/* TABLE */}

        <div className="card border-0 shadow-lg rounded-4 p-4">

          <h4 className="fw-bold text-primary mb-4">
            Attendance Report
          </h4>

          <div className="table-responsive">

            <table className="table table-hover align-middle">

              <thead className="table-light">

                <tr>
                  <th>Student Name</th>
                  <th>Room No</th>
                  <th>Present Days</th>
                  <th>Total Days</th>
                  <th>Attendance %</th>
                  <th>Status</th>
                </tr>

              </thead>

              <tbody>

                {attendanceData.length > 0 ? (

                  attendanceData.map(
                    (student, index) => (

                      <tr key={index}>

                        <td className="fw-semibold">
                          {student.student_name}
                        </td>

                        <td>
                          {student.room_no}
                        </td>

                        <td>
                          {student.present_days}
                        </td>

                        <td>
                          {student.total_days}
                        </td>

                        <td>
                          {student.attendance_percentage}%
                        </td>

                        <td>

                          {student.attendance_percentage >= 75 ? (

                            <span className="badge bg-success">
                              Good
                            </span>

                          ) : (

                            <span className="badge bg-danger">
                              Low
                            </span>
                          )}

                        </td>
                      </tr>
                    ))

                ) : (

                  <tr>

                    <td
                      colSpan="6"
                      className="text-center text-muted py-4"
                    >
                      No attendance records found
                    </td>

                  </tr>
                )}

              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}