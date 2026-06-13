const express =
require("express");

const router =
express.Router();

const {
  getRooms,
} = require(
  "../controllers/adminRoomController"
);

// GET ROOMS
router.get(
  "/",
  getRooms
);

module.exports = router;