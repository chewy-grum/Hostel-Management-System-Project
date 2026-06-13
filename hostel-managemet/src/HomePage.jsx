import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Footer from "./footer";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function HomePage() {

  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] =
    useState(false);

  useEffect(() => {

    setIsLoggedIn(
      !!localStorage.getItem("token")
    );

  }, []);

  // FEATURES ARRAY
  const features = [
    {
      title: "Room Allocation",
      desc:
        "Manage hostel rooms and student allotments easily.",
      icon: "fa-bed",
      path: "/room_details",
    },

    {
      title: "Online Fee Payment",
      desc:
        "Track and manage hostel fee payments digitally.",
      icon: "fa-credit-card",
      path: "/pay_fees",
    },

    {
      title: "Notice Board",
      desc:
        "Share important hostel announcements instantly.",
      icon: "fa-bullhorn",
      path: "/view_notice",
    },
  ];

  // FEATURE CLICK
  const handleFeatureClick = (path) => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token) {
      toast.warning("Please login to access this feature.");
      navigate("/login");
      return;
    }

    if (role === "student") {
      navigate(path);
      return;
    }

    if (role === "admin") {
      toast.info(
        "You are currently logged in as Admin. Student features are unavailable."
      );
      return;
    }

    if (role === "warden") {
      toast.info(
        "You are currently logged in as Warden. Student features are unavailable."
      );
      return;
    }

    toast.error("Invalid session. Please login again.");
    localStorage.clear();
    navigate("/login");
  };

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role) {
      toast.info(`Currently logged in as ${role}`);
    }
  }, []);

  return (
    <div
      style={{
        background: "#f8fafc",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
      }}
    >

      {/* HOVER EFFECT */}

      <style>{`

        .feature-card {
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .feature-card:hover {
          transform: translateY(-6px);
          box-shadow:
            0 10px 25px rgba(0,0,0,0.15);
        }

      `}</style>

      {/* MOVING NEWS LINE */}

      <div
        style={{
          background: "#2563EB",
          color: "white",
          padding: "10px 0",
          fontWeight: "bold",
          fontSize: "15px",
        }}
      >

        <marquee
          behavior="scroll"
          direction="left"
        >
          Hostel Fee Submission Deadline:
          20 May 2026 |
          New Visitor Entry Rules Updated |
          Hostel WiFi Maintenance on Sunday |
          Room Inspection Starts Next Week |
          New Hostel Rooms Available for Students
        </marquee>

      </div>

      {/* IMAGE SLIDER */}

      <div
        id="hostelCarousel"
        className="carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="2500"
      >

        {/* INDICATORS */}

        <div className="carousel-indicators">

          {[0, 1, 2, 3].map((i) => (

            <button
              key={i}
              type="button"
              data-bs-target="#hostelCarousel"
              data-bs-slide-to={i}
              className={
                i === 0 ? "active" : ""
              }
            ></button>

          ))}

        </div>

        {/* SLIDER IMAGES */}

        <div className="carousel-inner">

          {[
            {
              img: "/campuus.jpg",
              title:
                "Smart Hostel Management",
              text:
                "Manage hostel operations digitally and efficiently.",
            },

            {
              img: "/mess.png",
              title:
                "Student Friendly Environment",
              text:
                "Comfortable rooms and seamless administration.",
            },

            {
              img: "/reception.jpg",
              title:
                "Secure & Modern Campus",
              text:
                "Visitor tracking and attendance monitoring.",
            },

            {
              img: "/games.jpg",
              title:
                "Comfortable Hostel Life",
              text:
                "Enjoy recreation, comfort, and a better student experience.",
            },

          ].map((item, index) => (

            <div
              key={index}
              className={`carousel-item ${index === 0
                ? "active"
                : ""
                }`}
            >

              <img
                src={item.img}
                alt={item.title}
                className="d-block w-100"
                style={{
                  height: "400px", // slightly bigger than 300px
                  width: "100%",
                  objectFit: "cover",
                  borderRadius: "12px",
                }}
              />

              <div className="carousel-caption">

                <div
                  style={{
                    background:
                      "rgba(0,0,0,0.5)",
                    padding: "20px",
                    borderRadius: "15px",
                  }}
                >

                  <h1 className="fw-bold">
                    {item.title}
                  </h1>

                  <p className="fs-5">
                    {item.text}
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

        {/* PREVIOUS BUTTON */}

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#hostelCarousel"
          data-bs-slide="prev"
        >

          <span className="carousel-control-prev-icon"></span>

        </button>

        {/* NEXT BUTTON */}

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#hostelCarousel"
          data-bs-slide="next"
        >

          <span className="carousel-control-next-icon"></span>

        </button>

      </div>

      {/* FEATURES SECTION */}

      <section className="container py-5">

        <div className="text-center mb-5">

          <h1
            className="fw-bold"
            style={{
              color: "#2563EB",
            }}
          >
            Features
          </h1>

          <p className="text-muted">
            Smart features for students and wardens.
          </p>

        </div>

        <div className="row g-4">

          {features.map((item, index) => (

            <div
              className="col-lg-4"
              key={index}
            >

              <div
                onClick={() =>
                  handleFeatureClick(
                    item.path
                  )
                }
                className="card border-0 shadow-lg h-100 text-center p-4 feature-card"
                style={{
                  borderRadius: "20px",
                }}
              >

                <i
                  className={`fa-solid ${item.icon} mb-4`}
                  style={{
                    fontSize: "45px",
                    color: "#2563EB",
                  }}
                ></i>

                <h4 className="fw-bold">
                  {item.title}
                </h4>

                <p className="text-muted">
                  {item.desc}
                </p>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* ABOUT US SECTION */}

      <section
        className="py-5"
        style={{
          background: "#DBEAFE",
        }}
      >

        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-6 mb-4 mb-lg-0">

              <img
                src="/aboutus.png"
                alt="About Us"
                className="img-fluid shadow-lg"
                style={{
                  borderRadius: "20px",
                  width: "100%",
                  height: "350px",
                  objectFit: "cover",
                }}
              />

            </div>

            <div className="col-lg-6">

              <h1
                className="fw-bold mb-4"
                style={{
                  color: "#2563EB",
                }}
              >
                About Us
              </h1>

              <p
                className="text-muted"
                style={{
                  fontSize: "18px",
                  lineHeight: "32px",
                }}
              >
                Hostel Management System is a smart digital platform
                designed to simplify hostel administration for students,
                wardens, and management staff.
              </p>

              <p
                className="text-muted"
                style={{
                  fontSize: "17px",
                  lineHeight: "30px",
                }}
              >
                The system helps manage room allocation, fee payment,
                attendance, complaints, visitor entries, and notices
                efficiently with a modern and user-friendly interface.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* CONTACT US SECTION */}

      <section className="container py-5">

        <div className="text-center mb-5">

          <h1
            className="fw-bold"
            style={{
              color: "#2563EB",
            }}
          >
            Contact Us
          </h1>

          <p className="text-muted fs-5">
            Reach out to us for hostel support and assistance.
          </p>

        </div>

        <div className="row g-4">

          {/* ADDRESS */}

          <div className="col-lg-4">

            <div
              className="card border-0 shadow-lg text-center p-4 h-100"
              style={{
                borderRadius: "20px",
              }}
            >

              <i
                className="fa-solid fa-location-dot mb-4"
                style={{
                  fontSize: "45px",
                  color: "#2563EB",
                }}
              ></i>

              <h4 className="fw-bold">
                Address
              </h4>

              <p className="text-muted">
                College Hostel Campus,
                Uttar Pradesh, India
              </p>

            </div>

          </div>

          {/* PHONE */}

          <div className="col-lg-4">

            <div
              className="card border-0 shadow-lg text-center p-4 h-100"
              style={{
                borderRadius: "20px",
              }}
            >

              <i
                className="fa-solid fa-phone mb-4"
                style={{
                  fontSize: "45px",
                  color: "#2563EB",
                }}
              ></i>

              <h4 className="fw-bold">
                Phone
              </h4>

              <p className="text-muted">
                +91 9876543210
              </p>

            </div>

          </div>

          {/* EMAIL */}

          <div className="col-lg-4">

            <div
              className="card border-0 shadow-lg text-center p-4 h-100"
              style={{
                borderRadius: "20px",
              }}
            >

              <i
                className="fa-solid fa-envelope mb-4"
                style={{
                  fontSize: "45px",
                  color: "#2563EB",
                }}
              ></i>

              <h4 className="fw-bold">
                Email
              </h4>

              <p className="text-muted">
                hostelmanagement@gmail.com
              </p>

            </div>

          </div>

        </div>

      </section>

      <Footer />

    </div>
  );
} 