const express = require("express");

const router = express.Router();

const complaintController =
require("../controllers/viewComplaintController");

// GET STUDENT COMPLAINTS
router.get(
  "/complaints/:studentId",
  complaintController.getStudentComplaints
);

module.exports = router;