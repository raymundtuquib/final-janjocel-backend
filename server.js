import express from "express";
import cors from "cors";
import mysql from "mysql2";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// =========================
// 🚀 DATABASE CONNECTION
// =========================
const db = mysql.createConnection({
  host: process.env.MYSQLHOST,
  user: process.env.MYSQLUSER,
  password: process.env.MYSQLPASSWORD,
  database: process.env.MYSQLDATABASE,
  port: process.env.MYSQLPORT
});

db.connect((err) => {
  if (err) {
    console.error("❌ MySQL Connection Error:", err);
    return;
  }
  console.log("✅ Connected to Railway MySQL!");
});

// =========================
// 🚗 CAR CRUD API
// =========================

// GET all cars
app.get("/cars", (req, res) => {
  db.query("SELECT * FROM cars", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// ADD a car
app.post("/cars", (req, res) => {
  const { make, model, year } = req.body;
  const sql = "INSERT INTO cars (make, model, year) VALUES (?, ?, ?)";
  db.query(sql, [make, model, year], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ id: result.insertId, make, model, year });
  });
});

// UPDATE a car
app.put("/cars/:id", (req, res) => {
  const { id } = req.params;
  const { make, model, year } = req.body;

  const sql = "UPDATE cars SET make=?, model=?, year=? WHERE id=?";
  db.query(sql, [make, model, year, id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ id, make, model, year });
  });
});

// DELETE a car
app.delete("/cars/:id", (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM cars WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Deleted successfully" });
  });
});

// =========================
// 🚀 START SERVER
// =========================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
