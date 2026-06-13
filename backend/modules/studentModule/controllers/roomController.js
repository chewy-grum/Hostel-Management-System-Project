const Room = require("../models/RoomModel");

exports.getRooms = (req, res) => {

  Room.getAllRooms((err, results) => {

    if (err) {
      return res.status(500).json(err);
    }

    const rooms = {};

    results.forEach((row) => {

      // Create room only once
      if (!rooms[row.id]) {

        rooms[row.id] = {
          id: row.id,
          title: row.title,
          price: row.price,
          image: row.image,
          description: row.description,
          facilities: [],
        };
      }

      // Add facilities
      if (row.icon && row.text) {

        rooms[row.id].facilities.push({
          icon: row.icon,
          text: row.text,
        });
      }
    });

    // Convert object into array
    res.json(Object.values(rooms));
  });
};