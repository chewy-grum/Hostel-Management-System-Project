const db = require("../../../config/db");

const WardenAuth = {

  // CREATE WARDEN

  register: (
    data,
    callback
  ) => {

    const sql = `
      INSERT INTO wardens
      (
        fullName,
        email,
        wardenId,
        hostelBlock,
        password
      )
      VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [
        data.fullName,
        data.email,
        data.wardenId,
        data.hostelBlock,
        data.password,
      ],
      callback
    );
  },

  // FIND WARDEN BY EMAIL

  findByEmail: (
    email,
    callback
  ) => {

    const sql = `
      SELECT *
      FROM wardens
      WHERE email = ?
    `;

    db.query(
      sql,
      [email],
      callback
    );
  },

};

module.exports = WardenAuth;