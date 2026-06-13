const VisitorEntry =
require("../models/visitorEntryModel");

// GET ALL VISITORS

exports.getAllVisitors =
(
  req,
  res
) => {

  VisitorEntry.getAllVisitors(
    (
      err,
      result
    ) => {

      if (err) {

        console.log(err);

        return res
          .status(500)
          .json(err);
      }

      res.json(result);
    }
  );
};

// GET VISITORS BY DATE

exports.getVisitorsByDate =
(
  req,
  res
) => {

  const date =
    req.params.date;

  VisitorEntry.getVisitorsByDate(
    date,
    (
      err,
      result
    ) => {

      if (err) {

        console.log(err);

        return res
          .status(500)
          .json(err);
      }

      res.json(result);
    }
  );
};