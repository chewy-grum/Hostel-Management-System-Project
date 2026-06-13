const db = require("../../../config/db");

const Visitor = {

    // Get All Visitors
    getAllVisitors: (callback) => {

        const sql = `
      SELECT * FROM visitors
      ORDER BY created_at DESC
    `;

        db.query(sql, callback);
    },

    // Add Visitor
    addVisitor: (data, callback) => {

        const sql = `
      INSERT INTO visitors
      (visitorName, studentName, roomNumber, relation, entryTime, exitTime)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

        db.query(
            sql,
            [
                data.visitorName,
                data.studentName,
                data.roomNumber,
                data.relation,
                data.entryTime,
                data.exitTime,
            ],
            callback
        );
    },

    // Update Exit Time
    updateExitTime: (
        id,
        exitTime,
        callback
    ) => {

        const sql = `
    UPDATE visitors
    SET exitTime = ?
    WHERE id = ?
  `;

        db.query(
            sql,
            [exitTime, id],
            callback
        );
    },

};

module.exports = Visitor;