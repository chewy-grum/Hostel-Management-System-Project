const db =
require("../../../config/db");

const Dashboard = {

  getStats:
  async (callback) => {

    try {

      const studentSql =
        "SELECT COUNT(*) AS totalStudents FROM students";

      const wardenSql =
        "SELECT COUNT(*) AS totalWardens FROM wardens";

      const complaintSql =
        "SELECT COUNT(*) AS totalComplaints FROM complaints";

      const roomSql =
        "SELECT COUNT(DISTINCT room) AS totalRooms FROM students";

      db.query(studentSql,
        (err, students) => {

        if (err) return callback(err);

        db.query(wardenSql,
          (err, wardens) => {

          if (err) return callback(err);

          db.query(complaintSql,
            (err, complaints) => {

            if (err) return callback(err);

            db.query(roomSql,
              (err, rooms) => {

              if (err) return callback(err);

              callback(null, {
                totalStudents:
                  students[0].totalStudents,

                totalWardens:
                  wardens[0].totalWardens,

                totalComplaints:
                  complaints[0].totalComplaints,

                totalRooms:
                  rooms[0].totalRooms,
              });
            });
          });
        });
      });

    } catch (error) {
      callback(error);
    }
  },
};

module.exports = Dashboard;