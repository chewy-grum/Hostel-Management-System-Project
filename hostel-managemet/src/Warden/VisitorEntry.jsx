import React,{
  useState,
  useEffect,
} from "react";

import axios from "axios";

import { Link } from "react-router-dom";

import { toast } from "react-toastify";

import "bootstrap/dist/css/bootstrap.min.css";

import "@fortawesome/fontawesome-free/css/all.min.css";

export default function VisitorLog() {

  const [visitorList,
    setVisitorList] =
    useState([]);

  const [allVisitors,
    setAllVisitors] =
    useState([]);

  const [selectedDate,
    setSelectedDate] =
    useState("");

  useEffect(() => {

    fetchVisitors();

  }, []);

  const fetchVisitors =
    async () => {

      try {

        const res =
          await axios.get(
            "http://localhost:5000/api/warden/visitors"
          );

        setVisitorList(
          res.data
        );

        setAllVisitors(
          res.data
        );

      }

      catch (error) {

        console.log(error);

        toast.error(
          "Failed to fetch visitors"
        );
      }
    };

  const fetchVisitorsByDate =
    async () => {

      if (!selectedDate) {

        toast.error(
          "Please select a date"
        );

        return;
      }

      try {

        const res =
          await axios.get(
            `http://localhost:5000/api/warden/visitors/date/${selectedDate}`
          );

        setVisitorList(
          res.data
        );

      }

      catch (error) {

        console.log(error);

        toast.error(
          "Failed to fetch visitors"
        );
      }
    };

  const resetVisitors =
    () => {

      setVisitorList(
        allVisitors
      );

      setSelectedDate("");
    };

  const updateExitTime =
    async (id) => {

      try {

        const currentTime =
          new Date()
            .toLocaleTimeString(
              [],
              {
                hour: "2-digit",
                minute: "2-digit",
              }
            );

        await axios.put(
          `http://localhost:5000/api/warden/visitors/${id}`,
          {
            exitTime:
              currentTime,
          }
        );

        toast.success(
          "Exit marked successfully"
        );

        fetchVisitors();

      }

      catch (error) {

        console.log(error);

        toast.error(
          "Failed to update exit"
        );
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
          "Arial,sans-serif",
      }}
    >

      <div
        style={{
          width: "280px",
          background: "#ffffff",
          boxShadow:
            "0 0 20px rgba(0,0,0,0.08)",
          padding: "35px 25px",
        }}
      >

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
              className="fa-solid fa-book"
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
            Visitors
          </h3>

        </div>

        <div className="d-flex flex-column gap-3">

          <Link
            to="/add-visitor"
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

            <i className="fa-solid fa-user-plus me-2"></i>

            Add Visitor

          </Link>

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

            <i className="fa-solid fa-book me-2"></i>

            Visitor Log

          </button>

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

      <div className="flex-grow-1 p-5">

        <div className="mb-5">

          <h1
            className="fw-bold"
            style={{
              color: "#312e81",
            }}
          >
            Visitor Logs
          </h1>

          <p
            style={{
              color: "#64748b",
              fontSize: "18px",
            }}
          >
            Manage and track visitor history records
          </p>

        </div>

        <div
          className="card border-0 shadow-lg mb-4"
          style={{
            borderRadius: "20px",
          }}
        >

          <div className="card-body">

            <div className="row g-3 align-items-end">

              <div className="col-md-4">

                <label className="fw-bold mb-2">
                  Search Visitors By Date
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
                />

              </div>

              <div className="col-md-2">

                <button
                  className="btn btn-primary w-100"
                  onClick={
                    fetchVisitorsByDate
                  }
                >
                  Search
                </button>

              </div>

              <div className="col-md-2">

                <button
                  className="btn btn-secondary w-100"
                  onClick={
                    resetVisitors
                  }
                >
                  Reset
                </button>

              </div>

            </div>

          </div>

        </div>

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
              Visitor History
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
                    <th>Visitor</th>
                    <th>Student</th>
                    <th>Room</th>
                    <th>Relation</th>
                    <th>Entry</th>
                    <th>Exit</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>

                </thead>

                <tbody>

                  {visitorList.length > 0 ? (

                    visitorList.map(
                      (v) => (

                        <tr key={v.id}>

                          <td className="fw-semibold">
                            {v.visitorName}
                          </td>

                          <td>
                            {v.studentName}
                          </td>

                          <td>
                            {v.roomNumber}
                          </td>

                          <td>
                            {v.relation}
                          </td>

                          <td>
                            {v.entryTime}
                          </td>

                          <td>
                            {v.exitTime || "—"}
                          </td>

                          <td>
                            {new Date(
                              v.created_at
                            ).toLocaleDateString()}
                          </td>

                          <td>

                            {v.exitTime ? (

                              <span className="badge bg-success px-3 py-2">
                                Exited
                              </span>

                            ) : (

                              <button
                                className="btn btn-warning btn-sm fw-bold"
                                onClick={() =>
                                  updateExitTime(
                                    v.id
                                  )
                                }
                              >
                                Mark Exit
                              </button>
                            )}

                          </td>

                        </tr>
                      )
                    )

                  ) : (

                    <tr>

                      <td
                        colSpan="8"
                        className="text-center py-5 text-muted"
                      >
                        No visitor records available
                      </td>

                    </tr>
                  )}

                </tbody>

              </table>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}