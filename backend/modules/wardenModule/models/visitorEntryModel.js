const db =
require("../../../config/db");

const VisitorEntry = {

  // GET ALL VISITORS

  getAllVisitors: (
    callback
  ) => {

    const sql = `
      SELECT *
      FROM visitors
      ORDER BY created_at DESC
    `;

    db.query(
      sql,
      callback
    );
  },

  // GET VISITORS BY DATE

  getVisitorsByDate: (
    date,
    callback
  ) => {

    const sql = `
      SELECT *
      FROM visitors
      WHERE DATE(created_at) = ?
      ORDER BY created_at DESC
    `;

    db.query(
      sql,
      [date],
      callback
    );
  },

};

module.exports =
  VisitorEntry;