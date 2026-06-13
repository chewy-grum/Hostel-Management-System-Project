const Attendance =
  require("../models/adminAttendanceModel");

exports.getAttendance = (req, res) => {

  Attendance.getAttendanceReport(
    (err, attendanceResult) => {

      if (err) {
        return res.status(500).json(err);
      }

      Attendance.getTotalStudents(
        (err, totalResult) => {

          if (err) {
            return res.status(500).json(err);
          }

          res.json({
            attendance:
              attendanceResult,

            totalStudents:
              totalResult[0].total,
          });
        }
      );
    }
  );
};