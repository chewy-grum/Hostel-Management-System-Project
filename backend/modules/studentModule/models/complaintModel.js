const db =
  require("../../../config/db");

const Complaint = {

  // ADD COMPLAINT
  addComplaint: (
    data,
    callback
  ) => {

    const sql = `
  INSERT INTO complaints
  (
    student_id,
    category,
    title,
    description,
    status
  )
  VALUES (?, ?, ?, ?, ?)
`;

    db.query(
      sql,
      [
        data.student_id,
        data.category,
        data.title,
        data.description,
        "Pending",
      ],
      callback
    );
  },

  // GET COMPLAINTS
  getComplaints: (callback) => {

    const sql = `
      SELECT
        complaints.id,
        complaints.complaint,
        complaints.status,
        students.name,
        students.room
      FROM complaints
      JOIN students
      ON complaints.student_id =
      students.id
    `;

    db.query(sql, callback);
  },

  // UPDATE STATUS
  updateStatus: (
    id,
    status,
    callback
  ) => {

    const sql = `
      UPDATE complaints
      SET status = ?
      WHERE id = ?
    `;

    db.query(
      sql,
      [status, id],
      callback
    );
  },
};

module.exports = Complaint;