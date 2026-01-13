import pool from "../Database.js";

export async function doubleZanpakutou(name) {
    const result = await pool.query(
        `
        SELECT name 
        FROM zanpakutou
        WHERE name = $1
        `,[name]
    );
    return result.rowCount > 0;
}

export async function existsZanpakutou(id) {
  const result = await pool.query(
    `
        SELECT id FROM zanpakutou   
        WHERE id = $1`
        ,[id]
  );
  return result.rows[0];
}
