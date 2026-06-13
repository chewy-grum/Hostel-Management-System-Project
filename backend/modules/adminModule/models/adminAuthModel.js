const db = require("../../../config/db");

const AdminAuth = {

  // FIND ADMIN BY USERNAME

  findAdminByUsername: (
    username,
    callback
  ) => {

    const sql = `
      SELECT *
      FROM admin
      WHERE username = ?
    `;

    db.query(
      sql,
      [username],
      callback
    );
  },

};

module.exports = AdminAuth;