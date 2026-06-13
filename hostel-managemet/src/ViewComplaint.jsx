import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import axios from "axios";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

export default function ViewComplaints() {

  const [complaints, setComplaints] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  let user = null;

  try {

    const storedUser =
      localStorage.getItem("user");

    if (
      storedUser &&
      storedUser !== "undefined"
    ) {
      user = JSON.parse(storedUser);
    }

  }

  catch (error) {

    console.log(
      "Invalid user data in localStorage"
    );
  }

  // FETCH COMPLAINTS
  useEffect(() => {

    const fetchComplaints =
      async () => {

        if (!user) {

          toast.error(
            "Please login first"
          );

          return;
        }

        try {

          const res =
            await axios.get(
              `http://localhost:5000/api/student/complaints/${user.id}`
            );

          setComplaints(res.data);
        }

        catch (error) {

          console.log(error);

          toast.error(
            "Failed to load complaints"
          );
        }

        finally {

          setLoading(false);
        }
      };

    fetchComplaints();

  }, []);

  // STATUS COLORS
  const getStatusStyle = (status) => {

    if (status === "Pending") {

      return {
        background: "#fef3c7",
        color: "#b45309",
      };
    }

    if (status === "Resolved") {

      return {
        background: "#dcfce7",
        color: "#15803d",
      };
    }

    if (status === "Rejected") {

      return {
        background: "#fee2e2",
        color: "#dc2626",
      };
    }

    return {
      background: "#e0e7ff",
      color: "#4338ca",
    };
  };

  return (

    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right,#f0f7ff,#eef2ff)",
        display: "flex",
        fontFamily: "Arial",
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

        {/* Logo */}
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
              className="fa-solid fa-list-check"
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
            Complaints
          </h3>

        </div>

        {/* Navigation */}
        <div className="d-flex flex-column gap-3">

          {/* Raise Complaint */}
          <Link
            to="/raise_complaints"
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

            <i className="fa-solid fa-pen-to-square me-2"></i>

            Raise Complaint

          </Link>

          {/* View Complaints */}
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

            <i className="fa-solid fa-list-check me-2"></i>

            View Complaint Status

          </button>

          {/* Dashboard */}
          <Link
            to="/student_portal"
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

        {/* Header */}
        <div className="mb-4">

          <h2
            className="fw-bold"
            style={{
              color: "#4338ca",
            }}
          >
            Complaint Status
          </h2>

          <p className="text-muted">
            View all your submitted complaints
          </p>

        </div>

        {/* Loading */}
        {loading ? (

          <div className="text-center mt-5">

            <div
              className="spinner-border text-primary"
            ></div>

          </div>

        ) : complaints.length === 0 ? (

          // NO COMPLAINTS
          <div
            className="card border-0 shadow-sm text-center p-5"
            style={{
              borderRadius: "20px",
            }}
          >

            <i
              className="fa-regular fa-folder-open mb-3"
              style={{
                fontSize: "60px",
                color: "#818cf8",
              }}
            ></i>

            <h4
              className="fw-bold"
              style={{
                color: "#4338ca",
              }}
            >
              No Complaints Found
            </h4>

            <p className="text-muted">
              You haven't raised any complaints yet.
            </p>

          </div>

        ) : (

          // COMPLAINT CARDS
          <div className="row g-4">

            {complaints.map(
              (complaint) => (

                <div
                  className="col-lg-6"
                  key={complaint.id}
                >

                  <div
                    className="card border-0 shadow-sm h-100"
                    style={{
                      borderRadius: "20px",
                    }}
                  >

                    <div className="card-body p-4">

                      {/* Top */}
                      <div className="d-flex justify-content-between align-items-start mb-3">

                        <div>

                          <h5
                            className="fw-bold"
                            style={{
                              color: "#4338ca",
                            }}
                          >
                            {complaint.title}
                          </h5>

                          <p
                            className="mb-0 text-muted"
                          >
                            {
                              complaint.category
                            }
                          </p>

                        </div>

                        {/* Status */}
                        <span
                          className="px-3 py-2 rounded-pill fw-semibold"
                          style={
                            getStatusStyle(
                              complaint.status
                            )
                          }
                        >

                          {
                            complaint.status
                          }

                        </span>

                      </div>

                      {/* Description */}
                      <p
                        style={{
                          color: "#555",
                        }}
                      >
                        {
                          complaint.description
                        }
                      </p>

                      {/* Date */}
                      <div
                        className="mt-3"
                        style={{
                          fontSize: "14px",
                          color: "#777",
                        }}
                      >

                        <i className="fa-regular fa-calendar me-2"></i>

                        {
                          new Date(
                            complaint.created_at
                          ).toLocaleDateString()
                        }

                      </div>

                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}