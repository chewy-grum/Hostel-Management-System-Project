const Complaint =
require("../models/adminComplaintModel");

// GET COMPLAINTS
exports.getComplaints =
(req, res) => {

  Complaint.getAllComplaints(
    (err, result) => {

      if (err) {
        return res
          .status(500)
          .json(err);
      }

      res.json(result);
    }
  );
};

// RESOLVE
exports.resolveComplaint =
(req, res) => {

  const { id } = req.params;

  Complaint.resolveComplaint(
    id,
    (err, result) => {

      if (err) {
        return res
          .status(500)
          .json(err);
      }

      res.json({
        message:
        "Complaint resolved",
      });
    }
  );
};