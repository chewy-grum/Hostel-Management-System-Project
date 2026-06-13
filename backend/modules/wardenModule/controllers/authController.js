const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const WardenAuth = require("../models/authModel");

// ================= CREATE WARDEN BY ADMIN =================

exports.createWarden = async (req, res) => {

  try {

    const {
      fullName,
      email,
      wardenId,
      hostelBlock,
      password,
    } = req.body;

    // CHECK EXISTING EMAIL

    WardenAuth.findByEmail(

      email,

      async (err, result) => {

        if (err) {

          return res.status(500).json(err);

        }

        if (result.length > 0) {

          return res.status(400).json({

            message:
              "Email already exists",
          });
        }

        // HASH PASSWORD

        const hashedPassword =
          await bcrypt.hash(
            password,
            10
          );

        // SAVE WARDEN

        WardenAuth.register(

          {
            fullName,
            email,
            wardenId,
            hostelBlock,
            password:
              hashedPassword,
          },

          (err, result) => {

            if (err) {

              return res.status(500).json(err);

            }

            res.json({

              message:
                "Warden created successfully",
            });
          }
        );
      }
    );

  } catch (error) {

    res.status(500).json({

      error:
        error.message,
    });
  }
};

// ================= LOGIN WARDEN =================

exports.loginWarden =
  (req, res) => {

    try {

      const {
        email,
        password,
      } = req.body;

      WardenAuth.findByEmail(

        email,

        async (err, result) => {

          if (err) {

            return res.status(500).json(err);

          }

          if (result.length === 0) {

            return res.status(401).json({

              message:
                "Invalid Email",
            });
          }

          const warden =
            result[0];

          // CHECK PASSWORD

          const isMatch =
            await bcrypt.compare(

              password,

              warden.password
            );

          if (!isMatch) {

            return res.status(401).json({

              message:
                "Invalid Password",
            });
          }

          // ================= GENERATE TOKEN =================

          const token =
            jwt.sign(

              {
                id:
                  warden.id,

                email:
                  warden.email,

                role:
                  "warden",
              },

              "SECRET_KEY",

              {
                expiresIn:
                  "1d",
              }
            );

          // ================= RESPONSE =================

          res.json({

            message:
              "Login successful",

            token,

            warden: {

              id:
                warden.id,

              name:
                warden.fullName,

              email:
                warden.email,

              hostelBlock:
                warden.hostelBlock,

              role:
                "warden",
            },
          });
        }
      );

    } catch (error) {

      res.status(500).json({

        error:
          error.message,
      });
    }
  };