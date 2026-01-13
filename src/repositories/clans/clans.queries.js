import pool from "../Database.js";

export async function doubleClans(name) {
  const result = await pool.query(
    `SELECT *
         FROM clans
         WHERE name = $1;
        `,[name]
  );

  return result.rowCount > 0;
}

export async function existsClans(id) {
  const result = await pool.query(`
      SELECT * FROM clans 
      WHERE id = $1`, [id]);
  return result.rows[0];
}
