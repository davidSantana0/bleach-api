import pool from "../Database.js";

export async function doubleGotei(name, gotei_number) {
  const result = await pool.query(
    `   SELECT name 
        FROM gotei
        WHERE name = $1
          OR gotei_number = $2`,
    [name, gotei_number]
  );

  return result.rows[0];
}

export async function existsGotei(id) {
  const result = await pool.query(`SELECT id FROM gotei WHERE id = $1`, [id]);

  return result.rows[0];
}
