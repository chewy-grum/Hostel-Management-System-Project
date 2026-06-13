const db = require("../../../config/db");

const Dashboard = {
  getDashboardData: (studentId, callback) => {

    const studentSql = `
      SELECT room, feesPaid
      FROM students
      WHERE id = ?
    `;

    db.query(
      studentSql,
      [studentId],
      (err, studentRows) => {

        if (err) {
          return callback(err);
        }

        if (studentRows.length === 0) {
          return callback({
            message: "Student not found"
          });
        }

        const student = studentRows[0];

        const complaintSql = `
          SELECT COUNT(*) AS pendingComplaints
          FROM complaints
          WHERE student_id = ?
          AND status = 'Pending'
        `;

        db.query(
          complaintSql,
          [studentId],
          (err, complaintRows) => {

            if (err) {
              return callback(err);
            }

            const noticeSql = `
              SELECT COUNT(*) AS totalNotices
              FROM notices
            `;

            db.query(
              noticeSql,
              (err, noticeRows) => {

                if (err) {
                  return callback(err);
                }

                callback(null, {
                  roomNo:
                    student.room || "Not Allocated",

                  feeStatus:
                    student.feesPaid === 1
                      ? "Paid"
                      : "Pending",

                  complaints:
                    complaintRows[0]
                      .pendingComplaints,

                  notices:
                    noticeRows[0]
                      .totalNotices,
                });
              }
            );
          }
        );
      }
    );
  },
};

module.exports = Dashboard;