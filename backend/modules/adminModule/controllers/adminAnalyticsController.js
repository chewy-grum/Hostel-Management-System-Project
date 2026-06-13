const Analytics = require("../models/adminAnalyticsModel");

exports.getAnalytics = (req, res) => {

  const analytics = {};

  // Complaint Analytics
  Analytics.getComplaintAnalytics((err, complaintChart) => {

    if (err) {
      return res.status(500).json(err);
    }

    analytics.complaintData = complaintChart;

    // Room Analytics
    Analytics.getRoomAnalytics((err, roomChart) => {

      if (err) {
        return res.status(500).json(err);
      }

      analytics.roomData = roomChart;

      // Attendance Analytics
      Analytics.getAttendanceAnalytics((err, attendanceChart) => {

        if (err) {
          return res.status(500).json(err);
        }

        analytics.attendanceData = attendanceChart;

        res.json(analytics);
      });
    });
  });
};