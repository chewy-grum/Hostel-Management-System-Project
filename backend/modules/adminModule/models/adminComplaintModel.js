const db =
require("../../../config/db");

const Complaint = {

  // GET ALL
  getAllComplaints:
  (callback) => {

    const sql = `
      SELECT
        complaints.id,
        complaints.category,
        complaints.title,
        complaints.description,
        complaints.status,
        students.name AS student_name,
        students.room
      FROM complaints
      LEFT JOIN students
      ON complaints.student_id = students.id
      ORDER BY complaints.id DESC
    `;

    db.query(sql, callback);
  },

  // RESOLVE
  resolveComplaint:
  (id, callback) => {

    const sql = `
      UPDATE complaints
      SET status = 'Resolved'
      WHERE id = ?
    `;

    db.query(
      sql,
      [id],
      callback
    );
  },
};

module.exports = Complaint;