const MonitorStudents =
require("../models/monitorStudentsModel");

// Get Students
exports.getStudents =
(req, res) => {

  MonitorStudents.getAllStudents(
    (err, result) => {

      if (err) {

        return res.status(500).json({
          error:
            "Failed to fetch students",
        });
      }

      res.status(200).json(result);
    }
  );
};