import pool from "../Database.js";

export async function doubleRaces(name) {
  const result = await pool.query(
    `
      SELECT name
      FROM races 
      WHERE name = $1
    `,
    [name]
  );

  return result.rowCount > 0;
}

export async function existsRaces(id) {
  const result = await pool.query(
    `
      SELECT id FROM races 
      WHERE id = $1`,
       [id]
    );
  return result.rows[0];
}
