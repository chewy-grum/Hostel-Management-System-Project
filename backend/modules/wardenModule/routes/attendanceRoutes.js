const express = require("express");

const router = express.Router();

const {
  getAttendance,
  saveAttendance,
  getAttendanceByDate,
} = require(
  "../controllers/attendanceController"
);

// GET All Attendance
router.get("/", getAttendance);

// GET Attendance By Date
router.get("/:date", getAttendanceByDate);

// SAVE Attendance
router.post("/", saveAttendance);

module.exports = router;