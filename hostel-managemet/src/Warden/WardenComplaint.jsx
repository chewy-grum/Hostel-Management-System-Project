import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function WardenComplaint() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/warden/complaints"
      );
      setComplaints(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const markResolved = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/warden/complaints/resolve/${id}`,
        { status: "Resolved" }
      );

      fetchComplaints();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        background: "linear-gradient(to right, #dbeafe, #c7d2fe)",
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      <div className="container">
        <h2 className="text-center mb-4 fw-bold text-primary">
          Warden Complaint Dashboard
        </h2>
        <div className="d-flex justify-content-end mb-3">
          <Link
            to="/warden-dashboard"
            className="btn btn-outline-primary rounded-pill px-4 shadow-sm"
            style={{
              fontWeight: "500",
            }}
          >
            <i className="fa-solid fa-arrow-left me-2"></i>
            Dashboard
          </Link>
        </div>

        {complaints.length > 0 ? (
          complaints.map((item) => (
            <div
              key={item.id}
              className={`card mb-3 p-3 shadow-sm border-start border-4 ${item.status === "Resolved"
                  ? "border-success"
                  : "border-warning"
                }`}
              style={{ borderRadius: "15px" }}
            >
              {/* HEADER */}
              <div className="d-flex justify-content-between align-items-center flex-wrap">
                <div>
                  <h5 className="mb-1 fw-bold">
                    {item.student_name}
                  </h5>
                  <small className="text-muted">
                    Room: {item.room}
                  </small>
                </div>

                <span
                  className={`badge px-3 py-2 ${item.status === "Resolved"
                      ? "bg-success"
                      : "bg-warning text-dark"
                    }`}
                >
                  {item.status}
                </span>
              </div>

              {/* CATEGORY */}
              <p className="mt-3 mb-1">
                <strong>Category:</strong> {item.category}
              </p>

              {/* TITLE */}
              <p className="mb-1">
                <strong>Title:</strong> {item.title}
              </p>

              {/* COMPLAINT */}
              <p className="mb-2">
                <strong>Description:</strong> {item.description}
              </p>

              {/* BUTTON */}
              {item.status === "Pending" && (
                <button
                  className="btn btn-success btn-sm mt-2"
                  style={{
                    width: "180px",
                    borderRadius: "10px",
                  }}
                  onClick={() => markResolved(item.id)}
                >
                  Mark as Resolved
                </button>
              )}
            </div>
          ))
        ) : (
          <div className="card p-4 text-center shadow-sm border-0 rounded-4">
            <h5 className="text-muted">
              No complaints found
            </h5>
          </div>
        )}
      </div>
    </div>
  );
}