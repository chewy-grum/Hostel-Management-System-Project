const db = require("../../../config/db");

const Analytics = {

  // Complaint Pie Chart
  getComplaintAnalytics: (callback) => {

    const sql = `
      SELECT
        status AS name,
        COUNT(*) AS value
      FROM complaints
      GROUP BY status
    `;

    db.query(sql, callback);
  },

  // Room Occupancy Chart
  getRoomAnalytics: (callback) => {

    const sql = `
      SELECT
        title AS block,
        occupied
      FROM hostel_rooms
    `;

    db.query(sql, callback);
  },

  // Attendance Chart
  getAttendanceAnalytics: (callback) => {

    const sql = `
      SELECT

        DAYNAME(attendance_date) AS day,

        SUM(
          CASE
            WHEN status = 'Present'
            THEN 1
            ELSE 0
          END
        ) AS present,

        SUM(
          CASE
            WHEN status = 'Absent'
            THEN 1
            ELSE 0
          END
        ) AS absent

      FROM attendance

      GROUP BY attendance_date

      ORDER BY attendance_date

      LIMIT 7
    `;

    db.query(sql, callback);
  },
};

module.exports = Analytics;