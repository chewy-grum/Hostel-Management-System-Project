const Complaint =
require("../models/complaintModel");

// ADD COMPLAINT

exports.addComplaint = (
  req,
  res
) => {

  const complaintData = req.body;

  Complaint.addComplaint(
    complaintData,
    (err, result) => {

      if (err) {
        return res
          .status(500)
          .json(err);
      }

      res.json({
        message:
          "Complaint submitted successfully",
      });
    }
  );
};

// GET COMPLAINTS

exports.getComplaints = (
  req,
  res
) => {

  Complaint.getComplaints(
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

// UPDATE STATUS

exports.updateComplaintStatus =
(
  req,
  res
) => {

  const { id } = req.params;
  const { status } = req.body;

  Complaint.updateComplaintStatus(
    id,
    status,
    (err, result) => {

      if (err) {

        return res
          .status(500)
          .json(err);
      }

      res.json({
        message:
          "Complaint updated successfully",
      });
    }
  );
};