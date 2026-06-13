const express = require("express");

const router = express.Router();

const {
  getComplaints,
  updateComplaintStatus,
} = require("../controllers/complaintController");

// GET ALL COMPLAINTS
router.get(
  "/",
  getComplaints
);

// RESOLVE COMPLAINT
router.put(
  "/resolve/:id",
  updateComplaintStatus
);

module.exports = router;