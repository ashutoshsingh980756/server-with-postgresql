
import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import { pool } from "./db.js";
import usersRoutes from './routes/user.routes.js';
console.log('process.env', process.env)


const app = express();

app.use(cors());
app.use(express.json());

(async () => {
  try {
    await pool.query("SELECT 1");
    console.log("✅ PostgreSQL connected successfully");
  } catch (error) {
    console.error("❌ PostgreSQL connection failed");
    console.error(error.message);
    process.exit(1); // stop app if DB is down
  }
})();

app.use("/api/users", usersRoutes);

app.get("/api/health", async(req, res) => {
  res.json({ status: "ok" });
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
})