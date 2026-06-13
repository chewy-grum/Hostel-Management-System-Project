const Student = require("../models/StudentModel");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.registerStudent = async (req, res) => {

  const {
    name,
    email,
    studentId,
    course,
    password,
  } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    Student.createStudent(
      {
        name,
        email,
        studentId,
        course,
        password: hashedPassword,
      },

      (err, result) => {
        if (err) {
          if (err.code === "ER_DUP_ENTRY") {
            return res.status(400).json({
              message: "Email already exists",
            });
          }
          return res.status(500).json({
            message: "Registration Failed",
          });
        }
        res.json({
          message: "Student Registered Successfully",
        });
      }
    );

  } catch (error) {
    res.status(500).json(error);
  }
};

exports.loginStudent = (req, res) => {

  const { email, password } = req.body;
  Student.findByEmail(email, async (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }
    if (result.length === 0) {
      return res.status(401).json({
        message: "Incorrect or Unknown Email",
      });
    }

    const student = result[0];

    const isMatch =
      await bcrypt.compare(
        password,
        student.password
      );

    if (!isMatch) {
      return res.status(401).json({
        message: "Incorrect Password",
      });
    }

    const token = jwt.sign(
      {
        id: student.id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.json({
      message: "Login successful",
      token,

      student: {
        id: student.id,
        name: student.name,
        email: student.email,
        room: student.room,
        course: student.course,
      },
    });
  });
};