const express = require("express");

const router = express.Router();

const {
    getVisitors,
    addVisitor,
    updateExitTime,
} = require("../controllers/visitorController");


// GET ALL VISITORS
router.get("/", getVisitors);


// ADD VISITOR
router.post("/", addVisitor);


// UPDATE EXIT TIME
router.put("/:id", updateExitTime);


module.exports = router;