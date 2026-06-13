const express = require("express");
const router = express.Router();

const {
  addComplaint,
  getComplaints,
  updateComplaintStatus,
} = require(
  "../controllers/complaintController"
);

// ADD
router.post(
  "/complaints",
  addComplaint
);

// GET
router.get(
  "/student/complaints",
  getComplaints
);

// UPDATE STATUS
router.put(
  "/complaints/:id",
  updateComplaintStatus
);

module.exports = router;