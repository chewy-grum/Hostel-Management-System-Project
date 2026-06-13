const db = require("../../../config/db");

const Complaint = {

  // GET STUDENT COMPLAINTS
  getStudentComplaints:
    (studentId, callback) => {

      const sql = `
  SELECT
    id,
    student_id,
    category,
    title,
    description,
    status,
    created_at
  FROM complaints
  WHERE student_id = ?
  ORDER BY id DESC
`;

      db.query(
        sql,
        [studentId],
        callback
      );
    },

};

module.exports = Complaint;