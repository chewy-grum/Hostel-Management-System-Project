const db = require("../../../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// LOGIN ADMIN
exports.loginAdmin = (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM admin WHERE username = ?";

  db.query(sql, [username], async (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(401).json({ message: "Invalid username" });
    }

    const admin = result[0];

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { id: admin.id, role: "admin" },
      process.env.JWT_SECRET || "secretkey",
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: {
        id: admin.id,
        username: admin.username,
        role: "admin",
      },
    });
  });
};

// CREATE ADMIN (SIMPLE)
exports.createAdmin = async (req, res) => {
  const { username, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  const sql =
    "INSERT INTO admin (username, password, role) VALUES (?, ?, ?)";

  db.query(sql, [username, hashed, "admin"], (err) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Admin created successfully" });
  });
};