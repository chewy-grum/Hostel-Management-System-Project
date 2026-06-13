const express = require("express");

const router = express.Router();

const auth =
  require("../../../middleware/authMiddleware");

const {
  payFees,
} = require("../controllers/feeController");

router.post(
  "/",
  auth,
  payFees
);

module.exports = router;