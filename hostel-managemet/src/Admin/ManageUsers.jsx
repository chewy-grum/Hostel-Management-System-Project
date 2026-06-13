import {
  useEffect,
  useState,
} from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function ManageUsers() {

  const [users,
    setUsers] =
    useState([]);

  // FETCH USERS
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers =
    async () => {

      try {

        const res =
          await axios.get(
            "http://localhost:5000/api/admin/users"
          );

        setUsers(res.data);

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
            User Management
          </h1>

          <p className="text-muted">
            Manage students and wardens
          </p>

        </div>

        {/* TABLE */}

        <div className="card shadow-lg border-0 p-4">

          <div className="table-responsive">

            <table className="table table-hover align-middle">

              <thead className="table-primary">

                <tr>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Room</th>
                  <th>Status</th>
                </tr>

              </thead>

              <tbody>

                {users.length > 0 ? (

                  users.map((user) => (

                    <tr key={user.id}>

                      <td className="fw-semibold">
                        {user.name}
                      </td>

                      <td>

                        <span
                          className={`badge ${
                            user.role ===
                            "Student"
                              ? "bg-primary"
                              : "bg-success"
                          }`}
                        >
                          {user.role}
                        </span>

                      </td>

                      <td>
                        {user.room || "-"}
                      </td>

                      <td>

                        <span className="badge bg-success">
                          {user.status}
                        </span>

                      </td>

                    </tr>
                  ))

                ) : (

                  <tr>

                    <td
                      colSpan="4"
                      className="text-center py-4 text-muted"
                    >
                      No users found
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