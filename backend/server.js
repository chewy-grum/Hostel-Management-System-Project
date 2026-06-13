const express = require("express");
const cors = require("cors");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());


// STUDENT ROUTES

app.use(
  "/api/student/auth",
  require("./modules/studentModule/routes/authRoutes")
);

app.use(
  "/api/student/rooms",
  require("./modules/studentModule/routes/roomRoutes")
);

app.use(
  "/api/student/notices",
  require("./modules/studentModule/routes/noticeRoutes")
);

app.use(
  "/api/student/fees",
  require("./modules/studentModule/routes/feeRoutes")
);

app.use(
  "/api/student",
  require("./modules/studentModule/routes/complaintRoutes")
);

app.use(
  "/api/student", 
  require("./modules/studentModule/routes/viewComplaintRoutes")  
);

app.use(
  "/api/student",
  require(
    "./modules/studentModule/routes/dashboardRoutes"
  )
);

// WARDEN ROUTES

app.use(
  "/api/warden/attendance",
  require("./modules/wardenModule/routes/attendanceRoutes")
);

app.use(
  "/api/warden/monitor-students",
  require("./modules/wardenModule/routes/monitorStudentsRoutes")
);

app.use(
  "/api/warden/visitors",
  require("./modules/wardenModule/routes/visitorRoutes")
);

app.use(
  "/api/warden/visitors",
  require("./modules/wardenModule/routes/visitorEntryRoutes")
);

app.use(
  "/api/warden/complaints",
  require("./modules/wardenModule/routes/complaintRoutes")
);

// app.use(
//   "/api/warden/notices",
//   require("./modules/wardenModule/routes/noticeRoutes")
// );

app.use(
  "/api/warden/auth",
  require("./modules/wardenModule/routes/authRoutes")
);


// ADMIN

app.use(
  "/api/admin", 
  require("./modules/adminModule/routes/adminAuthRoutes")
);

app.use(
  "/api/admin/attendance",
  require("./modules/adminModule/routes/adminAttendanceRoutes")
);

app.use(
  "/api/admin/complaints",
  require("./modules/adminModule/routes/adminComplaintRoutes")
);

app.use(
  "/api/admin/rooms",
  require("./modules/adminModule/routes/adminRoomRoutes")
);

app.use(
  "/api/admin/users",
  require("./modules/adminModule/routes/adminUserRoutes")
);

app.use(
  "/api/admin/dashboard",
  require("./modules/adminModule/routes/adminDashboardRoutes")
);

app.use(
  "/api/admin",
  require("./modules/adminModule/routes/adminAnalyticsRoutes")
);


const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log(
    `Server Running on http://localhost:${PORT}`
  );
});