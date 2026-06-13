const User =
require("../models/adminUserModel");

// GET USERS
exports.getUsers =
(req, res) => {

  User.getAllUsers(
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