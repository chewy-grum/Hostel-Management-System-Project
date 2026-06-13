const db = require("../../../config/db");

const Attendance = {

  // GET ATTENDANCE REPORT

  getAttendanceReport: (
    callback
  ) => {

    const sql = `
      SELECT

        students.id 
        AS student_id,
        
        students.name
        AS student_name,

        attendance.room
        AS room_no,

        COUNT(*)
        AS total_days,

        SUM(
          CASE
            WHEN attendance.status = 'Present'
            THEN 1
            ELSE 0
          END
        ) AS present_days,

        ROUND(
          (
            SUM(
              CASE
                WHEN attendance.status = 'Present'
                THEN 1
                ELSE 0
              END
            ) * 100
          ) / COUNT(*),
          0
        ) AS attendance_percentage

      FROM attendance

      JOIN students
      ON attendance.student_id = students.id

      GROUP BY
        students.id,
        students.name,
        attendance.room

      ORDER BY
        attendance_percentage DESC
    `;

    db.query(sql, callback);
  },

  // TOTAL STUDENTS

  getTotalStudents: (
    callback
  ) => {

    const sql = `
      SELECT COUNT(*) AS total
      FROM students
    `;

    db.query(sql, callback);
  }

};

module.exports = Attendance;