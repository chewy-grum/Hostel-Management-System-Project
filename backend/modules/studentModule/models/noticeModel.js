const db = require("../config/db");

const Notice = {

  getAllNotices: (callback) => {

    const sql =
      "SELECT * FROM notices ORDER BY id DESC";

    db.query(sql, callback);
  },
};

module.exports = Notice;