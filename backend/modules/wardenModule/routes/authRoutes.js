const express = require("express");
const router = express.Router();

const {
  createWarden,
  loginWarden,
} = require("../controllers/authController");

// LOGIN WARDEN
router.post("/login", loginWarden);

// CREATE WARDEN (BY ADMIN)
router.post("/register", createWarden);

module.exports = router;