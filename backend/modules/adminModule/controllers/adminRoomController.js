const Room =
require("../models/adminRoomModel");

// GET ALL ROOMS
exports.getRooms =
(req, res) => {

  Room.getAllRooms(
    (err, result) => {

      if (err) {
        return res
          .status(500)
          .json(err);
      }

      res.json(result);
    }
  );
};