const db =
require("../../../config/db");

const User = {

  // GET ALL USERS
  getAllUsers:
  (callback) => {

    const sql = `

      SELECT
        id,
        name,
        'Student' AS role,
        room,
        'Active' AS status
      FROM students

      UNION

      SELECT
        id,
        fullName AS name,
        'Warden' AS role,
        '-' AS room,
        'Active' AS status
      FROM wardens

      ORDER BY role
    `;

    db.query(sql, callback);
  },

};

module.exports = User;