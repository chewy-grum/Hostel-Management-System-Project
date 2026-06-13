const db = require("../../../config/db");

const Attendance = {

  // GET ALL STUDENTS

  getAllAttendance: (callback) => {

    const sql = `
      SELECT
  id AS student_id,
  studentId AS student_roll_no,
  name,
  room,
  'Present' AS status
FROM students
ORDER BY studentId ASC
    `;

    db.query(sql, callback);
  },

  // SAVE ATTENDANCE

  saveAttendance: (students, callback) => {

    const values = students.map((student) => [
      student.student_id,
      student.status || "Present",
      new Date().toISOString().slice(0, 10),
      student.room || "N/A",
    ]);

    const sql = `
    INSERT INTO attendance
    (
      student_id,
      status,
      attendance_date,
      room
    )
    VALUES ?
    ON DUPLICATE KEY UPDATE
      status = VALUES(status),
      room = VALUES(room)
  `;

    db.query(sql, [values], callback);
  },

  // GET BY DATE

  getAttendanceByDate: (
    date,
    callback
  ) => {


    const sql = `
  SELECT
    attendance.id,
    students.studentId AS student_id,
    students.name AS student_name,
    attendance.room AS room_no,
    attendance.status,
    attendance.attendance_date
  FROM attendance
  JOIN students
  ON attendance.student_id = students.id
  WHERE attendance.attendance_date = ?
  ORDER BY students.studentId ASC
`;

    db.query(sql, [date], callback);
  },

};

module.exports = Attendance;