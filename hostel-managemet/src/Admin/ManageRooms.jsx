import {
  useEffect,
  useState,
} from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function ManageRooms() {

  const [rooms,
    setRooms] =
    useState([]);

  // FETCH ROOMS

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms =
    async () => {

      try {

        const res =
          await axios.get(
            "http://localhost:5000/api/admin/rooms"
          );

        setRooms(res.data);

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

        {/* HEADER */}

        <div className="text-center mb-5">

          <h1 className="fw-bold text-primary">
            Room Management
          </h1>

          <p className="text-muted">
            Monitor hostel room occupancy
            and facilities
          </p>

        </div>

        {/* ROOM CARDS */}

        <div className="row g-4">

          {rooms.length > 0 ? (

            rooms.map((room) => {

              const icons =
                room.facility_icons
                  ? room.facility_icons.split("||")
                  : [];

              const texts =
                room.facility_texts
                  ? room.facility_texts.split("||")
                  : [];

              const students =
                room.allocated_students
                  ? room.allocated_students.split("|||")
                  : [];

              return (

                <div
                  className="col-md-4"
                  key={room.id}
                >

                  <div
                    className="card shadow-lg border-0 h-100"
                    style={{
                      borderRadius: "18px",
                      overflow: "hidden",
                    }}
                  >

                    <div className="card-body">

                      {/* ROOM TITLE */}

                      <h4 className="fw-bold text-primary">

                        {room.title}

                      </h4>

                      {/* PRICE */}

                      <h5
                        className="fw-bold mb-3"
                        style={{
                          color: "#10b981",
                        }}
                      >
                        {room.price}
                      </h5>

                      {/* DESCRIPTION */}

                      <p
                        className="text-muted"
                        style={{
                          minHeight: "70px",
                        }}
                      >
                        {room.description}
                      </p>

                      

                      {/* ROOM INFO */}

                      <div className="mb-3">

                        <p className="mb-2">
                          <strong>
                            Room No:
                          </strong>{" "}
                          {room.room_no || "N/A"}
                        </p>

                        <p className="mb-2">
                          <strong>
                            Capacity:
                          </strong>{" "}
                          {room.capacity || 0}
                        </p>

                        <p className="mb-2">
                          <strong>
                            Occupied:
                          </strong>{" "}
                          {room.occupied || 0}
                        </p>

                        <p className="mb-2">
                          <strong>
                            Available:
                          </strong>{" "}
                          {(Number(room.capacity) || 0) -
                            (Number(room.occupied) || 0)}
                        </p>

                      </div>

                      {/* FACILITIES */}

                      <div>

                        <strong>
                          Facilities:
                        </strong>

                        <div className="mt-3 d-flex flex-wrap gap-2">

                          {texts.length > 0 ? (

                            texts.map(
                              (
                                text,
                                index
                              ) => (

                                <div
                                  key={index}
                                  className="d-flex align-items-center px-3 py-2"
                                  style={{
                                    background:
                                      "#eef2ff",
                                    borderRadius:
                                      "12px",
                                    fontSize:
                                      "14px",
                                    color:
                                      "#4338ca",
                                  }}
                                >

                                  <i
                                    className={`${icons[index]} me-2`}
                                  ></i>

                                  {text}

                                </div>
                              )
                            )

                          ) : (

                            <span className="text-muted">
                              No facilities
                            </span>

                          )}

                        </div>

                      </div>

                    </div>

                  </div>

                </div>
              );
            })

          ) : (

            <div className="text-center">

              <div className="card p-5 shadow border-0">

                <h4 className="text-muted">
                  No rooms found
                </h4>

              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}