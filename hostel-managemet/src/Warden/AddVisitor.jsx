import React,{
  useState,
} from "react";

import axios from "axios";

import { Link } from "react-router-dom";

import { toast } from "react-toastify";

import "bootstrap/dist/css/bootstrap.min.css";

import "@fortawesome/fontawesome-free/css/all.min.css";

export default function AddVisitor() {

  const [formData,
    setFormData] =
    useState({
      visitorName: "",
      studentName: "",
      roomNumber: "",
      relation: "",
      entryTime: "",
    });

  const [errors,
    setErrors] =
    useState({});

  // HANDLE CHANGE
  const handleChange =
    (e) => {

      const {
        name,
        value,
      } = e.target;

      const formattedValue =
        value.charAt(0)
          .toUpperCase() +
        value.slice(1);

      setFormData({
        ...formData,
        [name]:
          name === "entryTime"
            ? value
            : formattedValue,
      });
    };

  // VALIDATE
  const validate = () => {

    let newErrors = {};

    if (!formData.visitorName.trim()) {

      newErrors.visitorName =
        "Visitor name is required";

    }

    else if (
      !/^[A-Za-z ]+$/.test(
        formData.visitorName
      )
    ) {

      newErrors.visitorName =
        "Only alphabets allowed";
    }

    if (!formData.studentName.trim()) {

      newErrors.studentName =
        "Student name is required";

    }

    else if (
      !/^[A-Za-z ]+$/.test(
        formData.studentName
      )
    ) {

      newErrors.studentName =
        "Only alphabets allowed";
    }

    if (!formData.roomNumber.trim()) {

      newErrors.roomNumber =
        "Room number is required";
    }

    if (!formData.relation.trim()) {

      newErrors.relation =
        "Relation is required";
    }

    if (!formData.entryTime) {

      newErrors.entryTime =
        "Entry time is required";
    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors)
        .length === 0
    );
  };

  // SUBMIT
  const handleSubmit =
    async (e) => {

      e.preventDefault();

      if (!validate()) {

        return;
      }

      try {

        await axios.post(
          "http://localhost:5000/api/warden/visitors",
          formData
        );

        toast.success(
          "Visitor added successfully"
        );

        setFormData({
          visitorName: "",
          studentName: "",
          roomNumber: "",
          relation: "",
          entryTime: "",
        });

      }

      catch (error) {

        console.log(error);

        toast.error(
          "Failed to add visitor"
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
              className="fa-solid fa-user-plus"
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

        {/* NAVIGATION */}
        <div className="d-flex flex-column gap-3">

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

            <i className="fa-solid fa-user-plus me-2"></i>

            Add Visitor

          </button>

          <Link
            to="/visitor-entry"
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

            <i className="fa-solid fa-book me-2"></i>

            Visitor Log

          </Link>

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
        {/* HEADER */}
<div className="mb-5">

  <div
    className="d-flex align-items-center gap-4"
  >

    <div>

      <h1
        className="fw-bold mb-1"
        style={{
          color: "#312e81",
          fontSize: "42px",
        }}
      >
        Add Visitor
      </h1>

      <p
        className="mb-0"
        style={{
          color: "#64748b",
          fontSize: "17px",
        }}
      >
        Register and manage hostel visitor entries securely
      </p>

    </div>

  </div>

</div>

        {/* FORM CARD */}
        <div
          className="card border-0 shadow-lg mx-auto"
          style={{
            maxWidth: "700px",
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
              Visitor Entry Form
            </h3>

          </div>

          <div className="card-body p-5">

            <form onSubmit={handleSubmit}>

              {/* VISITOR NAME */}
              <div className="mb-4">

                <label className="form-label fw-bold mb-2">
                  Visitor Name
                </label>

                <input
                  type="text"
                  name="visitorName"
                  className="form-control"
                  value={formData.visitorName}
                  onChange={handleChange}
                  placeholder="Enter visitor name"
                  style={{
                    borderRadius: "14px",
                    padding: "12px",
                  }}
                />

                {errors.visitorName && (

                  <small className="text-danger">
                    {errors.visitorName}
                  </small>
                )}

              </div>

              {/* STUDENT NAME */}
              <div className="mb-4">

                <label className="form-label fw-bold mb-2">
                  Student Name
                </label>

                <input
                  type="text"
                  name="studentName"
                  className="form-control"
                  value={formData.studentName}
                  onChange={handleChange}
                  placeholder="Enter student name"
                  style={{
                    borderRadius: "14px",
                    padding: "12px",
                  }}
                />

                {errors.studentName && (

                  <small className="text-danger">
                    {errors.studentName}
                  </small>
                )}

              </div>

              {/* ROOM */}
              <div className="mb-4">

                <label className="form-label fw-bold mb-2">
                  Room Number
                </label>

                <input
                  type="text"
                  name="roomNumber"
                  className="form-control"
                  value={formData.roomNumber}
                  onChange={handleChange}
                  placeholder="Enter room number"
                  style={{
                    borderRadius: "14px",
                    padding: "12px",
                  }}
                />

                {errors.roomNumber && (

                  <small className="text-danger">
                    {errors.roomNumber}
                  </small>
                )}

              </div>

              {/* RELATION */}
              <div className="mb-4">

                <label className="form-label fw-bold mb-2">
                  Relation
                </label>

                <input
                  type="text"
                  name="relation"
                  className="form-control"
                  value={formData.relation}
                  onChange={handleChange}
                  placeholder="Enter relation"
                  style={{
                    borderRadius: "14px",
                    padding: "12px",
                  }}
                />

                {errors.relation && (

                  <small className="text-danger">
                    {errors.relation}
                  </small>
                )}

              </div>

              {/* ENTRY TIME */}
              <div className="mb-4">

                <label className="form-label fw-bold mb-2">
                  Entry Time
                </label>

                <input
                  type="time"
                  name="entryTime"
                  className="form-control"
                  value={formData.entryTime}
                  onChange={handleChange}
                  style={{
                    borderRadius: "14px",
                    padding: "12px",
                  }}
                />

                {errors.entryTime && (

                  <small className="text-danger">
                    {errors.entryTime}
                  </small>
                )}

              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="btn text-white fw-bold"
                style={{
                  background:
                    "linear-gradient(to right,#4338ca,#6366f1)",
                  borderRadius: "14px",
                  padding:
                    "12px 28px",
                  border: "none",
                }}
              >

                <i className="fa-solid fa-floppy-disk me-2"></i>

                Save Visitor

              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}