const express = require("express");

const router = express.Router();

const {
  getComplaints,
  resolveComplaint,
} = require(
  "../controllers/adminComplaintController"
);

// GET ALL
router.get(
  "/",
  getComplaints
);

// RESOLVE
router.put(
  "/resolve/:id",
  resolveComplaint
);

module.exports = router;