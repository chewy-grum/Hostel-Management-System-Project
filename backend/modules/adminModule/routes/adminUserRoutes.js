const express =
require("express");

const router =
express.Router();

const {
  getUsers,
} = require(
  "../controllers/adminUserController"
);

// GET USERS
router.get(
  "/",
  getUsers
);

module.exports = router;