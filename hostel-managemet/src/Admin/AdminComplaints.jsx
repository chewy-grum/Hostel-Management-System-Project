import {
  useEffect,
  useState,
} from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function AdminComplaints() {

  const [complaints,
    setComplaints] =
    useState([]);

  // FETCH
  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints =
    async () => {

      try {

        const res =
          await axios.get(
            "http://localhost:5000/api/admin/complaints"
          );

        setComplaints(res.data);

      } catch (error) {
        console.log(error);
      }
    };

  // RESOLVE
  const resolveComplaint =
    async (id) => {

      try {

        await axios.put(
          `http://localhost:5000/api/admin/complaints/resolve/${id}`
        );

        fetchComplaints();

      } catch (error) {
        console.log(error);
      }
    };

  return (

    <div
      style={{
        background:
          "linear-gradient(to right, #dbeafe, #c7d2fe)",
        minHeight: "100vh",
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

      <div className="container py-5">

        <div className="text-center mb-5">

          <h1 className="fw-bold text-primary">
            Complaint Management
          </h1>

          <p className="text-muted">
            Monitor and resolve hostel complaints
          </p>

        </div>

        {complaints.length > 0 ? (

          complaints.map((item) => (

            <div
              key={item.id}
              className={`card shadow-lg border-0 mb-4 p-4 border-start border-5 ${
                item.status === "Resolved"
                  ? "border-success"
                  : "border-warning"
              }`}
              style={{
                borderRadius: "18px",
              }}
            >

              <div className="d-flex justify-content-between align-items-center flex-wrap">

                <div>

                  <h4 className="fw-bold text-primary">
                    {item.title}
                  </h4>

                  <p className="mb-1 text-muted">
                    <strong>
                      Student:
                    </strong>{" "}
                    {item.student_name}
                  </p>

                  <p className="mb-1 text-muted">
                    <strong>
                      Room:
                    </strong>{" "}
                    {item.room}
                  </p>

                  <p className="mb-1">
                    <strong>
                      Category:
                    </strong>{" "}
                    {item.category}
                  </p>

                </div>

                <span
                  className={`badge px-4 py-2 ${
                    item.status ===
                    "Resolved"
                      ? "bg-success"
                      : "bg-warning text-dark"
                  }`}
                >
                  {item.status}
                </span>

              </div>

              <hr />

              <p className="mb-3">
                {item.description}
              </p>

              {item.status ===
                "Pending" && (

                <button
                  className="btn btn-success"
                  style={{
                    width: "200px",
                    borderRadius: "10px",
                  }}
                  onClick={() =>
                    resolveComplaint(
                      item.id
                    )
                  }
                >
                  Mark as Resolved
                </button>
              )}
            </div>
          ))

        ) : (

          <div className="card p-5 shadow border-0 text-center">

            <h4 className="text-muted">
              No complaints found
            </h4>

          </div>
        )}
      </div>
    </div>
  );
}