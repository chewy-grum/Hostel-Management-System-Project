import { Routes, Route }
  from "react-router-dom";

import {
  ToastContainer,
} from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

import HomePage from "./HomePage";

import Register from "./Register";

import StudentDashboard
  from "./StudentDashboard";

import PayFees
  from "./PayFees";

import RaiseComplaint
  from "./RaiseComplaint";

import RoomDetails
  from "./RoomDetails";

import ViewNotice
  from "./viewnotice";

import StudentLogin
  from "./Login";

import WardenLogin
  from "./Warden/WardenLogin";

import WardenRegister
  from "./Warden/WardenRegister";

import WardenDashboard
  from "./Warden/WardenDashboard";

import MonitorStudents
  from "./Warden/MonitorStudents";

import Attendance
  from "./Warden/Attendance";

import VisitorEntry
  from "./Warden/VisitorEntry";

import WardenComplaint
  from "./Warden/WardenComplaint";

import AboutUs
  from "./AboutUs";

import ContactUs
  from "./ContactUs";

import NavBar
  from "./NavBar";

import AdminLogin
  from "./Admin/AdminLogin";

import AdminDashboard
  from "./Admin/AdminDashboard";

import ManageUsers
  from "./Admin/ManageUsers";

import ManageRooms
  from "./Admin/ManageRooms";

import AdminComplaints
  from "./Admin/AdminComplaints";

import AdminAttendance
  from "./Admin/AdminAttendance";

import ProtectedRoute
  from "./routes/ProtectedRoute";

import AdminAnalytics
  from "./Admin/AdminAnalytics";
import ViewComplaints from "./ViewComplaint";
import ViewAttendance from "./Warden/ViewAttendance";
import AddVisitor from "./Warden/AddVisitor";

function App() {

  return (
    <>

      <ToastContainer

        position="top-right"

        autoClose={3000}

        hideProgressBar={true}

        closeOnClick

        pauseOnHover

        draggable

        theme="light"
      />

      <Routes>

        {/* ================= PUBLIC ROUTES ================= */}

        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/login"
          element={<StudentLogin />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/warden-login"
          element={<WardenLogin />}
        />

        <Route
          path="/about"
          element={<AboutUs />}
        />

        <Route
          path="/contact"
          element={<ContactUs />}
        />

        {/* ================= STUDENT ROUTES ================= */}

        <Route
          path="/student_portal"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/pay_fees"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <PayFees />
            </ProtectedRoute>
          }
        />

        <Route
          path="/raise_complaints"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <RaiseComplaint />
            </ProtectedRoute>
          }
        />

        <Route
          path="/view_complaints"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <ViewComplaints />
            </ProtectedRoute>
          }
        />

        <Route
          path="/room_details"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <RoomDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/view_notice"
          element={
            <ProtectedRoute allowedRoles={["student", "warden", "admin"]}>
              <ViewNotice />
            </ProtectedRoute>
          }
        />

        {/* ================= WARDEN ROUTES ================= */}

        <Route
          path="/warden-dashboard"
          element={
            <ProtectedRoute allowedRoles={["warden"]}>
              <WardenDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/monitor-students"
          element={
            <ProtectedRoute allowedRoles={["warden"]}>
              <MonitorStudents />
            </ProtectedRoute>
          }
        />

        <Route
          path="/attendance"
          element={
            <ProtectedRoute allowedRoles={["warden"]}>
              <Attendance />
            </ProtectedRoute>
          }
        />

        <Route
          path="/view-attendance"
          element={
            <ProtectedRoute allowedRoles={["warden"]}>
              <ViewAttendance />
            </ProtectedRoute>
          }
        />

        <Route
          path="/visitor-entry"
          element={
            <ProtectedRoute allowedRoles={["warden"]}>
              <VisitorEntry />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-visitor"
          element={
            <ProtectedRoute allowedRoles={["warden"]}>
              <AddVisitor />
            </ProtectedRoute>
          }
        />

        <Route
          path="/warden-complaints"
          element={
            <ProtectedRoute allowedRoles={["warden"]}>
              <WardenComplaint />
            </ProtectedRoute>
          }
        />
        
        {/* ================= ADMIN ROUTES ================= */}

        <Route
          path="/admin-login"
          element={<AdminLogin />}
        />

        {/* ADMIN DASHBOARD */}

        <Route
          path="/admin-dashboard"

          element={
            <ProtectedRoute
              allowedRoles={["admin"]}
            >

              <AdminDashboard />

            </ProtectedRoute>
          }
        />

        {/* CREATE WARDEN */}

        <Route
          path="/create-warden"

          element={
            <ProtectedRoute
              allowedRoles={["admin"]}
            >

              <WardenRegister />

            </ProtectedRoute>
          }
        />

        {/* MANAGE USERS */}

        <Route
          path="/manage-users"

          element={
            <ProtectedRoute
              allowedRoles={["admin"]}
            >

              <ManageUsers />

            </ProtectedRoute>
          }
        />

        {/* MANAGE ROOMS */}

        <Route
          path="/manage-rooms"

          element={
            <ProtectedRoute
              allowedRoles={["admin"]}
            >

              <ManageRooms />

            </ProtectedRoute>
          }
        />

        {/* ADMIN COMPLAINTS */}

        <Route
          path="/admin-complaints"

          element={
            <ProtectedRoute
              allowedRoles={["admin"]}
            >

              <AdminComplaints />

            </ProtectedRoute>
          }
        />

        {/* ADMIN ATTENDANCE */}

        <Route
          path="/admin-attendance"

          element={
            <ProtectedRoute
              allowedRoles={["admin"]}
            >

              <AdminAttendance />

            </ProtectedRoute>
          }
        />

        {/* ANALYTICS */}

        <Route
          path="/system-analytics"

          element={
            <ProtectedRoute
              allowedRoles={["admin"]}
            >

              <AdminAnalytics />

            </ProtectedRoute>
          }
        />

      </Routes>
    </>
  );
}

export default App;