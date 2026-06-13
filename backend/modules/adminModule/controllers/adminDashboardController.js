const db = require("../../../config/db");

exports.getDashboardStats = (req, res) => {

  const stats = {};

  // TOTAL STUDENTS
  db.query(
    "SELECT COUNT(*) AS totalStudents FROM students",
    (err, studentResult) => {

      if (err) {
        return res.status(500).json(err);
      }

      stats.students =
        studentResult[0].totalStudents;

      // TOTAL WARDENS
      db.query(
        "SELECT COUNT(*) AS totalWardens FROM wardens",
        (err, wardenResult) => {

          if (err) {
            return res.status(500).json(err);
          }

          stats.wardens =
            wardenResult[0].totalWardens;

          // TOTAL COMPLAINTS
          db.query(
            "SELECT COUNT(*) AS totalComplaints FROM complaints",
            (err, complaintResult) => {

              if (err) {
                return res.status(500).json(err);
              }

              stats.complaints =
                complaintResult[0].totalComplaints;

              // TOTAL ROOMS
              db.query(
                "SELECT COUNT(DISTINCT room) AS totalRooms FROM students",
                (err, roomResult) => {

                  if (err) {
                    return res.status(500).json(err);
                  }

                  stats.rooms =
                    roomResult[0].totalRooms;

                  res.json(stats);
                }
              );
            }
          );
        }
      );
    }
  );
};