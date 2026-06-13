const db = require("../../../config/db");

const Student = {
  createStudent: (data, callback) => {

    const sql =
      `INSERT INTO students
      (name, email, studentId, password, course)
      VALUES (?, ?, ?, ?, ?)`;

    db.query(
      sql,
      [
        data.name,
        data.email,
        data.studentId,
        data.password,
        data.course,
      ],
      callback
    );
  },

  findByEmail: (email, callback) => {
    const sql =
      "SELECT * FROM students WHERE email=?";

    db.query(sql, [email], callback);
  },

  findById: (id, callback) => {
    const sql =
      "SELECT * FROM students WHERE id=?";

    db.query(sql, [id], callback);
  },
};

module.exports = Student;