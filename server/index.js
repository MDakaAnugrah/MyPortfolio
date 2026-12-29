import "dotenv/config";
import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";

const {
  DB_HOST = "localhost",
  DB_USER = "root",
  DB_PASS = "COBA4j4buka",
  DB_NAME = "portfolio_db",
  PORT = 3001,
} = process.env;

const pool = mysql.createPool({
  host: DB_HOST,
  user: DB_USER,
  password: DB_PASS,
  database: DB_NAME,
  waitForConnections: true,
  connectionLimit: 5,
});

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));

app.get("/api/projects", async (_req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, title, description, thumbnail_url, link_url, tech_tags
       FROM projects
       ORDER BY sort_order ASC, id ASC`,
    );
    res.json(rows);
  } catch (err) {
    console.error("GET /api/projects failed:", err.message);
    res.status(500).json({ error: "Failed to load projects" });
  }
});

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
