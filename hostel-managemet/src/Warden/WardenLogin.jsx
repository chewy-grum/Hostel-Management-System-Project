import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import axios from "axios";

import {
  toast,
  ToastContainer,
} from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

import "bootstrap/dist/css/bootstrap.min.css";

import "@fortawesome/fontawesome-free/css/all.min.css";

function WardenLogin() {

  const navigate =
    useNavigate();

  const [formData, setFormData] =
    useState({

      email: "",

      password: "",
    });

  const [errors, setErrors] =
    useState({});

  // ================= HANDLE INPUT =================

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value,
    });
  };

  // ================= VALIDATION =================

  const validate = () => {

    let newErrors = {};

    // EMAIL

    if (
      !formData.email.trim()
    ) {

      newErrors.email =
        "Email is required";

    } else if (
      !/\S+@\S+\.\S+/.test(
        formData.email
      )
    ) {

      newErrors.email =
        "Enter valid email";
    }

    // PASSWORD

    if (
      !formData.password
    ) {

      newErrors.password =
        "Password is required";

    } else if (
      formData.password.length < 6
    ) {

      newErrors.password =
        "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors)
        .length === 0
    );
  };

  // ================= SUBMIT =================

  // ================= SUBMIT =================

const handleSubmit =
  async (e) => {

    e.preventDefault();

    if (validate()) {

      try {

        const res =
          await axios.post(

            "http://localhost:5000/api/warden/auth/login",

            {
              email:
                formData.email,

              password:
                formData.password,
            }
          );

        // ================= SAVE LOGIN DATA =================

        // SAVE COMMON TOKEN

        localStorage.setItem(
          "token",
          res.data.token
        );

        // SAVE WARDEN TOKEN

        localStorage.setItem(
          "wardenToken",
          res.data.token
        );

        // SAVE ROLE

        localStorage.setItem(
          "role",
          "warden"
        );

        // SAVE USER OBJECT FOR NAVBAR PROFILE

        localStorage.setItem(

          "user",

          JSON.stringify({

            name:
              res.data.warden?.name,

            email:
              res.data.warden?.email,

            role:
              "warden",
          })
        );

        // OPTIONAL EXTRA STORAGE

        localStorage.setItem(

          "warden",

          JSON.stringify(
            res.data.warden
          )
        );

        // SUCCESS MESSAGE

        toast.success(

          res.data.message,

          {
            position:
              "top-right",

            autoClose:
              1500,
          }
        );

        // REDIRECT

        setTimeout(() => {

          navigate(
            "/warden-dashboard"
          );

        }, 1600);

      } catch (error) {

        console.log(error);

        toast.error(

          error.response
            ?.data?.message ||

          "Login failed",

          {
            position:
              "top-right",

            autoClose:
              2000,
          }
        );
      }
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{

        background:
          "linear-gradient(to right, #dbeafe, #c7d2fe)",

        minHeight:
          "100vh",

        fontFamily:
          "Arial, sans-serif",
      }}
    >

      <div
        className="card shadow-lg border-0"
        style={{

          width: "100%",

          maxWidth: "900px",

          borderRadius: "20px",

          overflow: "hidden",
        }}
      >

        <div className="row g-0">

          {/* LEFT SIDE */}

          <div
            className="col-md-6 text-white p-5"
            style={{
              background:
                "#4f46e5",
            }}
          >

            <h2 className="fw-bold mb-3">
              Warden Portal
            </h2>

            <p>
              Manage hostel students,
              attendance, complaints,
              and activities from
              one dashboard.
            </p>

          </div>

          {/* RIGHT SIDE */}

          <div className="col-md-6 p-5 bg-white">

            <h3 className="fw-bold text-primary mb-3">

              Warden Login

            </h3>

            <form
              onSubmit={
                handleSubmit
              }
            >

              {/* EMAIL */}

              <div className="mb-3">

                <input
                  type="email"

                  name="email"

                  className="form-control"

                  placeholder="Email Address"

                  value={
                    formData.email
                  }

                  onChange={
                    handleChange
                  }
                />

                {errors.email && (

                  <small className="text-danger">

                    {errors.email}

                  </small>
                )}

              </div>

              {/* PASSWORD */}

              <div className="mb-3">

                <input
                  type="password"

                  name="password"

                  className="form-control"

                  placeholder="Password"

                  value={
                    formData.password
                  }

                  onChange={
                    handleChange
                  }
                />

                {errors.password && (

                  <small className="text-danger">

                    {errors.password}

                  </small>
                )}

              </div>

              {/* LOGIN BUTTON */}

              <button
                type="submit"

                className="btn w-100"

                style={{

                  background:
                    "#4f46e5",

                  color:
                    "white",

                  padding:
                    "10px",

                  borderRadius:
                    "10px",
                }}
              >

                Login

              </button>

            </form>

            {/* REGISTER LINK */}

            <p className="text-center mt-3">

              Only admin can create wardens

            </p>

            <div className="text-center">

              <Link
                to="/"

                className="fw-bold text-decoration-none"
              >

                Back to Home

              </Link>

            </div>

          </div>

        </div>

      </div>

      <ToastContainer />

    </div>
  );
}

export default WardenLogin;