const express =
require("express");

const router =
express.Router();

const {

  getAllVisitors,
  getVisitorsByDate,

} = require(
  "../controllers/visitorEntryController"
);

// GET ALL VISITORS

router.get(
  "/",
  getAllVisitors
);

// GET VISITORS BY DATE

router.get(
  "/date/:date",
  getVisitorsByDate
);

module.exports =
  router;