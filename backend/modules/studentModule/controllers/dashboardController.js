const Dashboard =
  require("../models/DashboardModel");

exports.getDashboardData = (
  req,
  res
) => {

  Dashboard.getDashboardData(
    req.user.id,
    (err, data) => {

      if (err) {
        return res
          .status(500)
          .json(err);
      }

      res.json(data);
    }
  );
};