const Attendance =
  require("../models/attendanceModel");

// Get All Attendance
exports.getAttendance =
(req, res) => {

  Attendance.getAllAttendance(
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
};

// Save Attendance
exports.saveAttendance =
(req, res) => {

  // console.log("BODY:", req.body);

  const students = req.body;

  Attendance.saveAttendance(
    students,
    (err, result) => {

      if (err) {

        console.log("MYSQL ERROR:", err);

        return res.status(500).json(err);
      }

      res.json({
        message:
          "Attendance saved successfully",
      });
    }
  );
};

// Get Past Attendance By Date
exports.getAttendanceByDate =
(req, res) => {

  const date = req.params.date;

  Attendance.getAttendanceByDate(
    date,
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
};