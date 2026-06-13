const db = require("../../../config/db");

const MonitorStudents = {

  getAllStudents: (callback) => {

    const sql = `
      SELECT
        students.id,
        students.name,
        students.room,
        students.course,
        attendance.status
      FROM students

      LEFT JOIN attendance
      ON students.id = attendance.student_id
      AND attendance.attendance_date = CURDATE()

      ORDER BY students.id ASC
    `;

    db.query(sql, callback);
  },

};

module.exports = MonitorStudents;