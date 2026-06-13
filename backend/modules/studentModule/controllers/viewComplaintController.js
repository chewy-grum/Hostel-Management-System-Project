const Complaint =
require("../models/viewComplaintModel");

// GET STUDENT COMPLAINTS
exports.getStudentComplaints =
(req, res) => {

  const studentId =
    req.params.studentId;

  Complaint.getStudentComplaints(

    studentId,

    (err, result) => {

      if (err) {

        console.log(err);

        return res.status(500).json({
          message:
            "Failed to fetch complaints",
        });
      }

      res.status(200).json(result);
    }
  );
};