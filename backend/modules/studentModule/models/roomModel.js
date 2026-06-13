const db = require("../../../config/db");

const Room = {

  getAllRooms: (callback) => {

    const sql = `
      SELECT
        hostel_rooms.id,
        hostel_rooms.title,
        hostel_rooms.price,
        hostel_rooms.image,
        hostel_rooms.description,
        room_facilities.icon,
        room_facilities.text
      FROM hostel_rooms
      LEFT JOIN room_facilities
      ON hostel_rooms.id = room_facilities.room_id
    `;

    db.query(sql, callback);
  },
};

module.exports = Room;