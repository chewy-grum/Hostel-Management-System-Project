const Notice =
  require("../models/NoticeModel");

exports.getNotices = (
  req,
  res
) => {

  Notice.getAllNotices(
    (err, result) => {

      if (err) {

        return res
          .status(500)
          .json({
            message:
              "Failed to fetch notices",
          });
      }

      res.json(result);
    }
  );
};