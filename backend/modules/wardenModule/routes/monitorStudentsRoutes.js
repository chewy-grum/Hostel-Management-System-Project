const express = require("express");

const router = express.Router();

const {
  getStudents,
} = require(
  "../controllers/monitorStudentsController"
);

// GET ALL STUDENTS
router.get("/", getStudents);

module.exports = router;