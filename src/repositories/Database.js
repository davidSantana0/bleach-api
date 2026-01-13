import pkg from "pg";
import { configDotenv } from "dotenv";
const { Pool } = pkg;

configDotenv();

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,   
  password: process.env.DB_PASSWORD,
  database: process.env.DATABASE,
  port: process.env.DB_PORT,
});

export default pool;

export async function ConnectDB(retries = 5, delay = 2000) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await pool.query('SELECT NOW() AS "thetime"');
      console.log("DB connected! Time:", res.rows[0].thetime);
      return;
    } catch (err) {
      console.error(`DB connection failed (attempt ${i + 1}): ${err.code}`);
      await new Promise(r => setTimeout(r, delay));
    }
  }
  console.error("Could not connect to the database after multiple attempts.");
}

