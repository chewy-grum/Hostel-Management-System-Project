const Complaint =
  require("../models/complaintModel");  

// Get Complaints

exports.getComplaints = (req, res) => {

  Complaint.getAllComplaints(
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
};

// Resolve Complaint

exports.updateComplaintStatus = (req, res) => {

  const { id } = req.params;

  Complaint.markResolved(
    id,
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message:
          "Complaint resolved successfully",
      });
    }
  );
};