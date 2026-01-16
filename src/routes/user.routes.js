import express from "express";
import { pool } from "../db.js";

const usersRoutes = express.Router();

usersRoutes.post("/", async (req, res) => {
  try {
    const { name, email } = req.body;

    const result = await pool.query(
      "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
      [name, email]
    );
    res.status(201).json({
      message: "User created successfully",
      data: result.rows[0],
    });
  } catch (error) {
    res.status(400).json({
      message: "User creation failed",
      error: error.message,
    });
  }
});

usersRoutes.get("/", async (_req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM users"
    );
    res.status(200).json({
      message: "User fetched successfully",
      data: result.rows,
    });
  } catch (error) {
    res.status(500).json({
      message: "User fetch failed",
      error: error.message,
    });
  }
});

export default usersRoutes;
