const db =
  require("../../../config/db");

const Room = {

  // GET ALL ROOMS WITH ALLOCATED STUDENTS

  getAllRooms:
    (callback) => {

      const sql = `
      SELECT
        hr.id,
        hr.title,
        hr.price,
        hr.image,
        hr.description,
        hr.room_no,
        hr.capacity,
        hr.occupied,

        GROUP_CONCAT(
          DISTINCT rf.icon
          SEPARATOR '||'
        ) AS facility_icons,

        GROUP_CONCAT(
          DISTINCT rf.text
          SEPARATOR '||'
        ) AS facility_texts,

        GROUP_CONCAT(
  DISTINCT CONCAT(
    s.studentId,
    ' - ',
    s.name,
    ' (',
    s.roomType,
    ')'
  )
  SEPARATOR '|||'
) AS allocated_students
 
      FROM hostel_rooms hr

      LEFT JOIN room_facilities rf
      ON hr.id = rf.room_id

      LEFT JOIN students s
      ON s.room = hr.room_no

      GROUP BY hr.id

      ORDER BY hr.id ASC
    `;

      db.query(sql, callback);
    },

};

module.exports = Room;