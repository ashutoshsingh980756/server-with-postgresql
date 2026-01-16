import dotenv from "dotenv";
dotenv.config();
import pg from 'pg';
const {Pool} = pg;
console.log('process.env.DATABASE_URL', process.env.DATABASE_URL)
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL
})