const db = require("../../../config/db");

const Warden = {

  findByEmail: (email, callback) => {

    const sql =
      "SELECT * FROM wardens WHERE email = ?";

    db.query(sql, [email], callback);
  },
};

module.exports = Warden;